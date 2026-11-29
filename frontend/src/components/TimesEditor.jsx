import { DAY_OPTIONS } from './Timetable'

export default function TimesEditor({ times, onChange, disabled }) {
  const set = (i, key, val) => onChange(times.map((t, j) => (j === i ? { ...t, [key]: key === 'period' ? Number(val) : val } : t)))
  return (
    <>
      {times.map((t, i) => (
        <div className="input-group mb-2" key={i} style={{ maxWidth: 360 }}>
          <select className="form-select" value={t.day} disabled={disabled} onChange={(e) => set(i, 'day', e.target.value)}>
            {DAY_OPTIONS.map(([v, ko]) => <option key={v} value={v}>{ko}요일</option>)}
          </select>
          <select className="form-select" value={t.period} disabled={disabled} onChange={(e) => set(i, 'period', e.target.value)}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((p) => <option key={p} value={p}>{p}교시</option>)}
          </select>
          {times.length > 1 && !disabled && (
            <button type="button" className="btn btn-outline-secondary" onClick={() => onChange(times.filter((_, j) => j !== i))}>삭제</button>
          )}
        </div>
      ))}
      {!disabled && (
        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => onChange([...times, { day: 'MON', period: 1 }])}>+ 시간 추가</button>
      )}
    </>
  )
}
