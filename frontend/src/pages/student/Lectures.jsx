import { useEffect, useState } from 'react'
import { api } from '../../api/client'
import PageHead from '../../components/PageHead'
import { DAY_OPTIONS, timesText } from '../../components/Timetable'
import { useToast } from '../../components/Toast'

export default function Lectures() {
  const toast = useToast()
  const [list, setList] = useState([])
  const [mine, setMine] = useState({ list: [], totalCredit: 0, confirmed: false })
  const [q, setQ] = useState({ keyword: '', major: '', day: '' })

  const load = async (params = q) => {
    const [l, m] = await Promise.all([api.lectures(params), api.myRegister()])
    setList(l); setMine(m)
  }
  useEffect(() => { load() }, [])

  const apply = async (l) => {
    try {
      await api.register(l.id)
      toast(`${l.subjectName} ${l.classNum}분반 신청 완료`)
      load()
    } catch (e) { toast(e.message, 'error') }
  }

  const appliedIds = new Set(mine.list.map((r) => r.lecture.id))

  return (
    <>
      <PageHead crumb={['수강신청']} title="수강신청" />

      <div className="alert alert-secondary py-2 small">
        신청 학점 <b>{mine.totalCredit}</b> / 18 · 신청 과목 <b>{mine.list.length}</b>개
        {mine.confirmed && <span className="badge bg-dark ms-2">확정 완료</span>}
      </div>

      <form className="card card-body mb-3" onSubmit={(e) => { e.preventDefault(); load() }}>
        <div className="row g-2">
          <div className="col-md-6">
            <input className="form-control" placeholder="과목명 또는 교수명" value={q.keyword}
                   onChange={(e) => setQ({ ...q, keyword: e.target.value })} />
          </div>
          <div className="col-md-2">
            <select className="form-select" value={q.major} onChange={(e) => setQ({ ...q, major: e.target.value })}>
              <option value="">전체 학과</option>
              <option>컴퓨터공학</option><option>수학</option><option>교양</option>
            </select>
          </div>
          <div className="col-md-2">
            <select className="form-select" value={q.day} onChange={(e) => setQ({ ...q, day: e.target.value })}>
              <option value="">전체 요일</option>
              {DAY_OPTIONS.map(([v, ko]) => <option key={v} value={v}>{ko}</option>)}
            </select>
          </div>
          <div className="col-md-2 d-grid"><button className="btn btn-dark">검색</button></div>
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-bordered table-hover bg-white text-center">
          <thead className="table-light">
            <tr><th>과목명</th><th>분반</th><th>교수</th><th>학점</th><th>시간</th><th>인원</th><th>신청</th></tr>
          </thead>
          <tbody>
            {list.map((l) => {
              const full = l.nowCount >= l.maxCount
              const done = appliedIds.has(l.id)
              return (
                <tr key={l.id}>
                  <td className="text-start">{l.subjectName}</td>
                  <td>{l.classNum}</td>
                  <td>{l.profName}</td>
                  <td>{l.credit}</td>
                  <td>{timesText(l.times)}</td>
                  <td>{l.nowCount}/{l.maxCount}</td>
                  <td>
                    {done ? <span className="badge bg-dark">신청됨</span>
                      : full ? <span className="badge bg-secondary">마감</span>
                      : <button className="btn btn-sm btn-outline-dark" disabled={mine.confirmed} onClick={() => apply(l)}>신청</button>}
                  </td>
                </tr>
              )
            })}
            {!list.length && <tr><td colSpan="7" className="text-muted py-4">검색 결과가 없습니다.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  )
}
