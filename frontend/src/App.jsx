import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { api, USE_MOCK } from './api/client'
import { store } from './api/mock'
import Layout from './components/Layout'
import Login from './pages/Login'
import Lectures from './pages/student/Lectures'
import MyTimetable from './pages/student/MyTimetable'
import MyLectures from './pages/prof/MyLectures'
import CreateLecture from './pages/prof/CreateLecture'
import LectureDetail from './pages/prof/LectureDetail'
import ProfTimetable from './pages/prof/ProfTimetable'

export default function App() {
  const [user, setUser] = useState(undefined) // undefined = 확인 중, null = 로그인 안 됨

  const loadMe = () => api.me().then(setUser).catch(() => setUser(null))

  useEffect(() => {
    if (USE_MOCK && !store.get()) return setUser(null)
    loadMe()
  }, [])

  const mockLogin = (role) => { store.set(role); loadMe() }
  const logout = () => { store.set(null); setUser(null) }

  if (user === undefined) return null
  if (!user) return <Login onMockLogin={mockLogin} />

  const home = user.role === 'PROF' ? '/prof/lectures' : '/student/lectures'
  return (
    <Routes>
      <Route element={<Layout user={user} onLogout={logout} />}>
        {user.role === 'STUDENT' && <>
          <Route path="/student/lectures" element={<Lectures />} />
          <Route path="/student/timetable" element={<MyTimetable />} />
        </>}
        {user.role === 'PROF' && <>
          <Route path="/prof/lectures" element={<MyLectures />} />
          <Route path="/prof/lectures/new" element={<CreateLecture />} />
          <Route path="/prof/lectures/:id" element={<LectureDetail />} />
          <Route path="/prof/timetable" element={<ProfTimetable />} />
        </>}
        <Route path="*" element={<Navigate to={home} replace />} />
      </Route>
    </Routes>
  )
}
