const DAYS = [['MON', '월'], ['TUE', '화'], ['WED', '수'], ['THU', '목'], ['FRI', '금']]
const PERIODS = [1, 2, 3, 4, 5, 6, 7, 8, 9]
const TONES = ['bg-dark text-white', 'bg-secondary text-white', 'bg-secondary-subtle', 'bg-body-secondary border', 'bg-white border border-dark', 'bg-dark-subtle']

export const toneOf = (name) => TONES[[...name].reduce((s, c) => s + c.charCodeAt(0), 0) % TONES.length]

export default function Timetable({ slots, onPick }) {
  return (
    <table className="table table-bordered tt mb-0 bg-white">
      <thead className="table-light text-center">
        <tr><th>교시</th>{DAYS.map(([, ko]) => <th key={ko}>{ko}</th>)}</tr>
      </thead>
      <tbody>
        {PERIODS.map((p) => (
          <tr key={p}>
            <td className="period text-center text-muted small">{p}</td>
            {DAYS.map(([d]) => {
              const s = slots.find((x) => x.day === d && x.period === p)
              return (
                <td key={d}>
                  {s && (
                    <div className={`tt-block ${toneOf(s.subjectName)} ${onPick ? 'tt-click' : ''}`}
                         onClick={onPick ? () => onPick(s) : undefined}>
                      <div className="fw-bold">{s.subjectName}</div>
                      <div>{s.classNum}분반</div>
                    </div>
                  )}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export const dayKo = { MON: '월', TUE: '화', WED: '수', THU: '목', FRI: '금' }
export const DAY_OPTIONS = DAYS
export const timesText = (times) => times.map((t) => `${dayKo[t.day]}${t.period}`).join(', ')
