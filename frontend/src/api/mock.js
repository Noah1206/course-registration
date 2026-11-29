// 백엔드가 아직 없어서 쓰는 가짜 데이터. 서버 검증 규칙을 똑같이 흉내낸다.
const MAX_CREDIT = 18

// localStorage가 막힌 환경에서도 동작하게 메모리 값으로 대체
let memRole = null
export const store = {
  get: () => { try { return localStorage.getItem('mockRole') } catch { return memRole } },
  set: (v) => { memRole = v; try { v ? localStorage.setItem('mockRole', v) : localStorage.removeItem('mockRole') } catch {} },
}

const subjects = [
  { id: 1, name: '자료구조', credit: 3, major: '컴퓨터공학' },
  { id: 2, name: '컴퓨터구조', credit: 3, major: '컴퓨터공학' },
  { id: 3, name: '운영체제', credit: 3, major: '컴퓨터공학' },
  { id: 4, name: '데이터베이스', credit: 3, major: '컴퓨터공학' },
  { id: 5, name: '선형대수', credit: 3, major: '수학' },
  { id: 6, name: '확률과 통계', credit: 3, major: '수학' },
  { id: 7, name: '영어 커뮤니케이션', credit: 2, major: '교양' },
  { id: 8, name: '기독교 세계관', credit: 2, major: '교양' },
]

let lectures = [
  { id: 1, subjectId: 1, classNum: 1, profName: '김교수', maxCount: 40, nowCount: 38, times: [{ day: 'MON', period: 1 }, { day: 'WED', period: 1 }] },
  { id: 2, subjectId: 1, classNum: 2, profName: '이교수', maxCount: 40, nowCount: 12, times: [{ day: 'TUE', period: 3 }, { day: 'THU', period: 3 }] },
  { id: 3, subjectId: 2, classNum: 1, profName: '박교수', maxCount: 35, nowCount: 35, times: [{ day: 'MON', period: 3 }, { day: 'WED', period: 3 }] },
  { id: 4, subjectId: 3, classNum: 1, profName: '김교수', maxCount: 30, nowCount: 21, times: [{ day: 'TUE', period: 1 }, { day: 'THU', period: 1 }] },
  { id: 5, subjectId: 4, classNum: 1, profName: '최교수', maxCount: 30, nowCount: 9, times: [{ day: 'MON', period: 1 }, { day: 'FRI', period: 2 }] },
  { id: 6, subjectId: 5, classNum: 1, profName: '정교수', maxCount: 50, nowCount: 44, times: [{ day: 'WED', period: 5 }, { day: 'FRI', period: 5 }] },
  { id: 7, subjectId: 6, classNum: 1, profName: '한교수', maxCount: 50, nowCount: 30, times: [{ day: 'TUE', period: 5 }, { day: 'THU', period: 5 }] },
  { id: 8, subjectId: 7, classNum: 3, profName: 'Smith', maxCount: 20, nowCount: 17, times: [{ day: 'MON', period: 6 }] },
  { id: 9, subjectId: 8, classNum: 1, profName: '윤교수', maxCount: 80, nowCount: 52, times: [{ day: 'FRI', period: 3 }] },
]

let registers = []
let nextRegId = 1
let nextLecId = 100
let confirmed = false

const users = {
  STUDENT: { id: 1, name: '조현웅', email: 'student@handong.ac.kr', role: 'STUDENT', major: '컴퓨터공학' },
  PROF: { id: 1, name: '김교수', email: 'prof@handong.ac.kr', role: 'PROF', major: '컴퓨터공학' },
}

class ApiError extends Error {
  constructor(status, code, msg) { super(msg); this.status = status; this.code = code }
}

const subjectOf = (l) => subjects.find((s) => s.id === l.subjectId)
const toDto = (l) => {
  const s = subjectOf(l)
  return { id: l.id, subjectName: s.name, classNum: l.classNum, credit: s.credit, profName: l.profName, maxCount: l.maxCount, nowCount: l.nowCount, times: l.times, major: s.major }
}
const overlap = (a, b) => a.some((x) => b.some((y) => x.day === y.day && x.period === y.period))
const wait = (v) => new Promise((r) => setTimeout(() => r(structuredClone(v)), 150))
const role = () => store.get() || 'STUDENT'

const myRegister = () => {
  const list = registers.map((r) => ({ id: r.id, lecture: toDto(lectures.find((l) => l.id === r.lectureId)), createdAt: r.createdAt }))
  return { list, totalCredit: list.reduce((s, r) => s + r.lecture.credit, 0), confirmed }
}

export const mock = {
  me: () => wait(users[role()]),

  lectures: ({ keyword = '', major = '', day = '' } = {}) =>
    wait(lectures.map(toDto).filter((l) =>
      (!keyword || l.subjectName.includes(keyword) || l.profName.includes(keyword)) &&
      (!major || l.major === major) &&
      (!day || l.times.some((t) => t.day === day)))),

  register: async (lectureId) => {
    if (confirmed) throw new ApiError(403, 'ALREADY_CONFIRMED', '이미 수강신청을 확정했습니다.')
    const lec = lectures.find((l) => l.id === lectureId)
    if (!lec) throw new ApiError(404, 'NOT_FOUND', '없는 강의입니다.')
    const mine = registers.map((r) => lectures.find((l) => l.id === r.lectureId))
    if (mine.some((l) => l.id === lec.id)) throw new ApiError(409, 'ALREADY_REGISTERED', '이미 신청한 강의입니다.')
    if (mine.some((l) => l.subjectId === lec.subjectId)) throw new ApiError(409, 'DUPLICATE_SUBJECT', '같은 과목의 다른 분반을 이미 신청했습니다.')
    if (lec.nowCount >= lec.maxCount) throw new ApiError(409, 'FULL', '정원이 다 찼습니다.')
    const total = mine.reduce((s, l) => s + subjectOf(l).credit, 0)
    if (total + subjectOf(lec).credit > MAX_CREDIT) throw new ApiError(409, 'CREDIT_OVER', `최대 ${MAX_CREDIT}학점까지 신청할 수 있습니다.`)
    const clash = mine.find((l) => overlap(l.times, lec.times))
    if (clash) throw new ApiError(409, 'TIME_CONFLICT', `${subjectOf(clash).name}와(과) 시간이 겹칩니다.`)
    lec.nowCount++
    const r = { id: nextRegId++, lectureId, createdAt: new Date().toISOString() }
    registers.push(r)
    return wait({ id: r.id, lecture: toDto(lec), createdAt: r.createdAt })
  },

  myRegister: () => wait(myRegister()),

  cancel: async (id) => {
    if (confirmed) throw new ApiError(403, 'ALREADY_CONFIRMED', '확정 후에는 취소할 수 없습니다.')
    const r = registers.find((x) => x.id === id)
    if (!r) throw new ApiError(404, 'NOT_FOUND', '없는 신청입니다.')
    lectures.find((l) => l.id === r.lectureId).nowCount--
    registers = registers.filter((x) => x.id !== id)
    return wait(null)
  },

  confirm: async () => {
    if (confirmed) throw new ApiError(409, 'ALREADY_CONFIRMED', '이미 확정했습니다.')
    if (!registers.length) throw new ApiError(400, 'EMPTY', '신청한 강의가 없습니다.')
    confirmed = true
    return wait(myRegister())
  },

  timetable: () => {
    const src = role() === 'PROF'
      ? lectures.filter((l) => l.profName === users.PROF.name)
      : registers.map((r) => lectures.find((l) => l.id === r.lectureId))
    return wait(src.flatMap((l) => l.times.map((t) => ({ ...t, subjectName: subjectOf(l).name, classNum: l.classNum, lectureId: l.id }))))
  },

  profSubjects: () => wait(subjects.map(({ id, name, credit }) => ({ id, name, credit }))),

  profLectures: () => wait(lectures.filter((l) => l.profName === users.PROF.name).map(toDto)),

  createLecture: async ({ subjectId, classNum, maxCount, times }) => {
    if (!subjectId || !classNum || !maxCount || !times.length) throw new ApiError(400, 'INVALID', '입력값을 확인해주세요.')
    const mine = lectures.filter((l) => l.profName === users.PROF.name)
    if (lectures.some((l) => l.subjectId === subjectId && l.classNum === classNum)) throw new ApiError(409, 'DUPLICATE_CLASS', '이미 있는 분반 번호입니다.')
    const clash = mine.find((l) => overlap(l.times, times))
    if (clash) throw new ApiError(409, 'TIME_CONFLICT', `${subjectOf(clash).name} 강의와 시간이 겹칩니다.`)
    const l = { id: nextLecId++, subjectId, classNum, profName: users.PROF.name, maxCount, nowCount: 0, times }
    lectures.push(l)
    return wait(toDto(l))
  },

  lecture: async (id) => {
    const l = lectures.find((x) => x.id === id)
    if (!l) throw new ApiError(404, 'NOT_FOUND', '없는 강의입니다.')
    return wait(toDto(l))
  },

  updateLecture: async (id, { maxCount, times }) => {
    const l = lectures.find((x) => x.id === id)
    if (!l) throw new ApiError(404, 'NOT_FOUND', '없는 강의입니다.')
    if (l.profName !== users.PROF.name) throw new ApiError(403, 'FORBIDDEN', '본인 분반만 수정할 수 있습니다.')
    if (!maxCount || maxCount < 1 || !times.length) throw new ApiError(400, 'INVALID', '입력값을 확인해주세요.')
    if (maxCount < l.nowCount) throw new ApiError(409, 'FULL', `정원은 현재 신청 인원(${l.nowCount}명)보다 작을 수 없습니다.`)
    const key = (ts) => ts.map((t) => `${t.day}${t.period}`).sort().join()
    if (l.nowCount > 0 && key(times) !== key(l.times)) throw new ApiError(409, 'HAS_STUDENT', '수강생이 있는 분반은 시간을 바꿀 수 없습니다.')
    const clash = lectures.find((x) => x.id !== id && x.profName === users.PROF.name && overlap(x.times, times))
    if (clash) throw new ApiError(409, 'TIME_CONFLICT', `${subjectOf(clash).name} 강의와 시간이 겹칩니다.`)
    l.maxCount = maxCount
    l.times = times
    return wait(toDto(l))
  },

  lectureStudents: async (id) => {
    const l = lectures.find((x) => x.id === id)
    if (!l) throw new ApiError(404, 'NOT_FOUND', '없는 강의입니다.')
    const real = registers.some((r) => r.lectureId === id) ? [{ id: 1, studentNum: '22300001', name: users.STUDENT.name }] : []
    const names = ['김민준', '이서연', '박지호', '최수아', '정예준', '강하은', '조도윤', '윤지우', '장시우', '임서윤', '한주원', '오하린']
    const fake = Array.from({ length: Math.max(0, l.nowCount - real.length) }, (_, i) => ({
      id: 100 + i, studentNum: String(22400000 + l.id * 100 + i + 1), name: names[(i + l.id) % names.length],
    }))
    return wait([...real, ...fake])
  },

  deleteLecture: async (id) => {
    const l = lectures.find((x) => x.id === id)
    if (!l) throw new ApiError(404, 'NOT_FOUND', '없는 강의입니다.')
    if (l.nowCount > 0) throw new ApiError(409, 'HAS_STUDENT', '수강생이 있는 강의는 삭제할 수 없습니다.')
    lectures = lectures.filter((x) => x.id !== id)
    return wait(null)
  },
}
