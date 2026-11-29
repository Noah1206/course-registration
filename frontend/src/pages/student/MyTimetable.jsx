import { useEffect, useState } from 'react'
import { api } from '../../api/client'
import Modal from '../../components/Modal'
import PageHead from '../../components/PageHead'
import Timetable, { timesText } from '../../components/Timetable'
import { useToast } from '../../components/Toast'

export default function MyTimetable() {
  const toast = useToast()
  const [slots, setSlots] = useState([])
  const [mine, setMine] = useState({ list: [], totalCredit: 0, confirmed: false })
  const [modal, setModal] = useState(null)

  const load = async () => {
    const [t, m] = await Promise.all([api.timetable(), api.myRegister()])
    setSlots(t); setMine(m)
  }
  useEffect(() => { load() }, [])

  const run = async () => {
    const m = modal
    setModal(null)
    try {
      if (m.type === 'cancel') { await api.cancel(m.reg.id); toast('취소했습니다.') }
      else { await api.confirm(); toast('수강신청을 확정했습니다.') }
      load()
    } catch (e) { toast(e.message, 'error') }
  }

  return (
    <>
      <PageHead crumb={['내 시간표']} title="내 시간표">
        <button className="btn btn-dark" disabled={mine.confirmed || !mine.list.length} onClick={() => setModal({ type: 'confirm' })}>수강신청 확정</button>
      </PageHead>

      {mine.confirmed && <div className="alert alert-dark py-2 small">수강신청이 확정되었습니다. 더 이상 변경할 수 없습니다.</div>}

      <div className="row g-4">
        <div className="col-lg-7">
          <Timetable slots={slots} />
        </div>
        <div className="col-lg-5">
          <div className="card">
            <div className="card-header d-flex justify-content-between">
              <span>신청 내역</span>
              <span className="text-muted small">{mine.list.length}과목 · {mine.totalCredit}학점</span>
            </div>
            <ul className="list-group list-group-flush">
              {mine.list.map((r) => (
                <li key={r.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <div>{r.lecture.subjectName} <span className="text-muted small">{r.lecture.classNum}분반</span></div>
                    <div className="text-muted small">{r.lecture.profName} · {r.lecture.credit}학점 · {timesText(r.lecture.times)}</div>
                  </div>
                  {mine.confirmed
                    ? <span className="badge bg-dark">확정</span>
                    : <button className="btn btn-sm btn-outline-secondary" onClick={() => setModal({ type: 'cancel', reg: r })}>취소</button>}
                </li>
              ))}
              {!mine.list.length && <li className="list-group-item text-muted small py-4 text-center">신청한 강의가 없습니다.</li>}
            </ul>
          </div>
        </div>
      </div>

      {modal?.type === 'cancel' && (
        <Modal title="신청 취소" okText="취소하기" onClose={() => setModal(null)} onOk={run}>
          {modal.reg.lecture.subjectName} {modal.reg.lecture.classNum}분반 신청을 취소할까요?
        </Modal>
      )}
      {modal?.type === 'confirm' && (
        <Modal title="수강신청 확정" okText="확정" onClose={() => setModal(null)} onOk={run}>
          {mine.list.length}과목 {mine.totalCredit}학점을 확정합니다. 확정 후에는 신청과 취소를 할 수 없습니다.
        </Modal>
      )}
    </>
  )
}
