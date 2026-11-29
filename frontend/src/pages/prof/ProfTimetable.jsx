import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../api/client'
import PageHead from '../../components/PageHead'
import Timetable from '../../components/Timetable'

export default function ProfTimetable() {
  const nav = useNavigate()
  const [slots, setSlots] = useState([])
  useEffect(() => { api.timetable().then(setSlots) }, [])

  return (
    <>
      <PageHead crumb={['강의 시간표']} title="강의 시간표" />
      <p className="text-muted small">강의를 누르면 분반 상세로 이동합니다.</p>
      <Timetable slots={slots} onPick={(s) => nav(`/prof/lectures/${s.lectureId}`)} />
    </>
  )
}
