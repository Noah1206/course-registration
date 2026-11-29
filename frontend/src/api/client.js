import { mock } from './mock'

// VITE_API_URL이 있으면 실제 Spring Boot 서버, 없으면 mock 데이터 사용
export const API_URL = import.meta.env.VITE_API_URL || ''
export const USE_MOCK = !API_URL

async function request(method, path, body) {
  const res = await fetch(API_URL + path, {
    method,
    credentials: 'include', // 세션 쿠키 (Google 로그인)
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  if (res.status === 204) return null
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const err = new Error(data?.msg || '요청에 실패했습니다.')
    err.status = res.status
    err.code = data?.code
    throw err
  }
  return data
}

const qs = (params) => new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString()

const real = {
  me: () => request('GET', '/api/user/me'),
  lectures: (params) => request('GET', `/api/lectures?${qs(params)}`),
  register: (lectureId) => request('POST', '/api/register', { lectureId }),
  myRegister: () => request('GET', '/api/register'),
  cancel: (id) => request('DELETE', `/api/register/${id}`),
  confirm: () => request('POST', '/api/register/confirm'),
  timetable: () => request('GET', '/api/timetable'),
  profSubjects: () => request('GET', '/api/prof/subjects'),
  profLectures: () => request('GET', '/api/prof/lectures'),
  createLecture: (body) => request('POST', '/api/prof/lectures', body),
  lecture: (id) => request('GET', `/api/lectures/${id}`),
  updateLecture: (id, body) => request('PUT', `/api/prof/lectures/${id}`, body),
  deleteLecture: (id) => request('DELETE', `/api/prof/lectures/${id}`),
  lectureStudents: (id) => request('GET', `/api/prof/lectures/${id}/students`),
}

export const api = USE_MOCK ? mock : real

export const googleLoginUrl = `${API_URL}/oauth2/authorization/google`
