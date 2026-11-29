import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { USE_MOCK, API_URL } from '../api/client'

const menus = {
  STUDENT: [['/student/lectures', '수강신청'], ['/student/timetable', '내 시간표']],
  PROF: [['/prof/lectures', '내 분반'], ['/prof/lectures/new', '분반 개설'], ['/prof/timetable', '강의 시간표']],
}

export default function Layout({ user, onLogout }) {
  const nav = useNavigate()
  const logout = async () => {
    if (!USE_MOCK) await fetch(`${API_URL}/logout`, { method: 'POST', credentials: 'include' }).catch(() => {})
    onLogout()
    nav('/')
  }

  return (
    <>
      <nav className="navbar navbar-expand navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand fw-bold">모수</span>
          <ul className="navbar-nav me-auto">
            {menus[user.role].map(([to, label]) => (
              <li className="nav-item" key={to}>
                <NavLink to={to} end className="nav-link">{label}</NavLink>
              </li>
            ))}
          </ul>
          <span className="navbar-text me-3 small">
            {user.name} ({user.role === 'PROF' ? '교수' : '학생'})
          </span>
          <button className="btn btn-outline-light btn-sm" onClick={logout}>로그아웃</button>
        </div>
      </nav>
      <main className="container py-4"><Outlet /></main>
    </>
  )
}
