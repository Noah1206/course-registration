import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../../api/client'
import Modal from '../../components/Modal'
import PageHead from '../../components/PageHead'
import { timesText } from '../../components/Timetable'
import { useToast } from '../../components/Toast'

export default function MyLectures() {
  const toast = useToast()
  const nav = useNavigate()
  const [list, setList] = useState([])
  const [target, setTarget] = useState(null)

  const load = async () => setList(await api.profLectures())
  useEffect(() => { load() }, [])

  const remove = async () => {
    const l = target
    setTarget(null)
    try { await api.deleteLecture(l.id); toast('삭제했습니다.'); load() } catch (e) { toast(e.message, 'error') }
  }

  return (
    <>
      <PageHead crumb={['내 분반']} title="내 분반">
        <button className="btn btn-dark" onClick={() => nav('/prof/lectures/new')}>분반 개설</button>
      </PageHead>

      <div className="table-responsive">
        <table className="table table-bordered table-hover bg-white text-center">
          <thead className="table-light">
            <tr><th>과목명</th><th>분반</th><th>학점</th><th>시간</th><th>인원</th><th>관리</th></tr>
          </thead>
          <tbody>
            {list.map((l) => (
              <tr key={l.id}>
                <td className="text-start"><Link to={`/prof/lectures/${l.id}`} className="link-dark">{l.subjectName}</Link></td>
                <td>{l.classNum}</td>
                <td>{l.credit}</td>
                <td>{timesText(l.times)}</td>
                <td>{l.nowCount}/{l.maxCount}</td>
                <td>
                  <button className="btn btn-sm btn-outline-dark me-1" onClick={() => nav(`/prof/lectures/${l.id}`)}>상세</button>
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => setTarget(l)}>삭제</button>
                </td>
              </tr>
            ))}
            {!list.length && <tr><td colSpan="6" className="text-muted py-4">개설한 분반이 없습니다.</td></tr>}
          </tbody>
        </table>
      </div>

      {target && (
        <Modal title="분반 삭제" okText="삭제" onClose={() => setTarget(null)} onOk={remove}>
          {target.subjectName} {target.classNum}분반을 삭제할까요? 수강생이 있으면 삭제할 수 없습니다.
        </Modal>
      )}
    </>
  )
}
