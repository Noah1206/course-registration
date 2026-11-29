import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../api/client'
import PageHead from '../../components/PageHead'
import TimesEditor from '../../components/TimesEditor'
import { useToast } from '../../components/Toast'

export default function CreateLecture() {
  const toast = useToast()
  const nav = useNavigate()
  const [subjects, setSubjects] = useState([])
  const [form, setForm] = useState({ subjectId: '', classNum: 1, maxCount: 30, times: [{ day: 'MON', period: 1 }] })

  useEffect(() => { api.profSubjects().then(setSubjects) }, [])
  const subject = subjects.find((s) => s.id === Number(form.subjectId))

  const submit = async (e) => {
    e.preventDefault()
    try {
      const l = await api.createLecture({
        subjectId: Number(form.subjectId), classNum: Number(form.classNum), maxCount: Number(form.maxCount), times: form.times,
      })
      toast(`${l.subjectName} ${l.classNum}분반 개설 완료`)
      nav('/prof/lectures')
    } catch (err) { toast(err.message, 'error') }
  }

  return (
    <>
      <PageHead crumb={['분반 개설']} title="분반 개설" />

      <form className="card" onSubmit={submit} style={{ maxWidth: 640 }}>
        <div className="card-body">
          <div className="mb-3">
            <label className="form-label">과목</label>
            <select className="form-select" required value={form.subjectId} onChange={(e) => setForm({ ...form, subjectId: e.target.value })}>
              <option value="">선택</option>
              {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            {subject && <div className="form-text">{subject.credit}학점</div>}
          </div>
          <div className="row g-3 mb-3">
            <div className="col">
              <label className="form-label">분반 번호</label>
              <input className="form-control" type="number" min="1" required value={form.classNum} onChange={(e) => setForm({ ...form, classNum: e.target.value })} />
            </div>
            <div className="col">
              <label className="form-label">정원</label>
              <input className="form-control" type="number" min="1" required value={form.maxCount} onChange={(e) => setForm({ ...form, maxCount: e.target.value })} />
            </div>
          </div>
          <div className="mb-1">
            <label className="form-label">강의 시간</label>
            <TimesEditor times={form.times} onChange={(times) => setForm({ ...form, times })} />
          </div>
        </div>
        <div className="card-footer text-end">
          <button type="button" className="btn btn-secondary me-2" onClick={() => nav('/prof/lectures')}>취소</button>
          <button className="btn btn-dark">개설</button>
        </div>
      </form>
    </>
  )
}
