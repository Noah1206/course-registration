import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../../api/client'
import Modal from '../../components/Modal'
import PageHead from '../../components/PageHead'
import TimesEditor from '../../components/TimesEditor'
import { timesText } from '../../components/Timetable'
import { useToast } from '../../components/Toast'

export default function LectureDetail() {
  const { id } = useParams()
  const toast = useToast()
  const nav = useNavigate()
  const [lec, setLec] = useState(null)
  const [students, setStudents] = useState([])
  const [form, setForm] = useState(null)
  const [asking, setAsking] = useState(false)

  const load = async () => {
    try {
      const [l, s] = await Promise.all([api.lecture(Number(id)), api.lectureStudents(Number(id))])
      setLec(l); setStudents(s); setForm({ maxCount: l.maxCount, times: l.times })
    } catch (e) { toast(e.message, 'error'); nav('/prof/lectures') }
  }
  useEffect(() => { load() }, [id])

  const save = async (e) => {
    e.preventDefault()
    try { await api.updateLecture(lec.id, { maxCount: Number(form.maxCount), times: form.times }); toast('수정했습니다.'); load() }
    catch (err) { toast(err.message, 'error') }
  }
  const remove = async () => {
    setAsking(false)
    try { await api.deleteLecture(lec.id); toast('삭제했습니다.'); nav('/prof/lectures') } catch (err) { toast(err.message, 'error') }
  }

  if (!lec || !form) return null
  const locked = lec.nowCount > 0

  return (
    <>
      <PageHead crumb={['내 분반', '상세']} title={`${lec.subjectName} ${lec.classNum}분반`}>
        <button className="btn btn-outline-secondary" onClick={() => setAsking(true)}>삭제</button>
      </PageHead>

      <div className="row g-4">
        <div className="col-lg-5">
          <form className="card" onSubmit={save}>
            <div className="card-header">분반 정보</div>
            <div className="card-body">
              <p className="small text-muted mb-3">{lec.credit}학점 · {timesText(lec.times)} · 신청 {lec.nowCount}명</p>
              <div className="mb-3">
                <label className="form-label">정원</label>
                <input className="form-control" type="number" min={Math.max(1, lec.nowCount)} required value={form.maxCount} onChange={(e) => setForm({ ...form, maxCount: e.target.value })} />
                <div className="form-text">현재 인원({lec.nowCount}명)보다 줄일 수 없습니다.</div>
              </div>
              <div>
                <label className="form-label">강의 시간</label>
                <TimesEditor times={form.times} disabled={locked} onChange={(times) => setForm({ ...form, times })} />
                {locked && <div className="form-text">수강생이 있어 시간을 바꿀 수 없습니다.</div>}
              </div>
            </div>
            <div className="card-footer text-end">
              <button className="btn btn-dark">저장</button>
            </div>
          </form>
        </div>
        <div className="col-lg-7">
          <div className="card">
            <div className="card-header d-flex justify-content-between">
              <span>수강생 목록</span><span className="text-muted small">{students.length}명</span>
            </div>
            <div className="table-responsive" style={{ maxHeight: 480 }}>
              <table className="table table-sm table-hover mb-0 text-center">
                <thead className="table-light sticky-top"><tr><th>#</th><th>학번</th><th>이름</th></tr></thead>
                <tbody>
                  {students.map((s, i) => (
                    <tr key={s.id}><td>{i + 1}</td><td>{s.studentNum}</td><td>{s.name}</td></tr>
                  ))}
                  {!students.length && <tr><td colSpan="3" className="text-muted py-4">신청한 학생이 없습니다.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {asking && (
        <Modal title="분반 삭제" okText="삭제" onClose={() => setAsking(false)} onOk={remove}>
          {lec.subjectName} {lec.classNum}분반을 삭제할까요? 수강생이 있으면 삭제할 수 없습니다.
        </Modal>
      )}
    </>
  )
}
