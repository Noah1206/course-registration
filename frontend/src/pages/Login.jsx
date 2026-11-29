import { googleLoginUrl, USE_MOCK } from '../api/client'

export default function Login({ onMockLogin }) {
  return (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <div className="container" style={{ maxWidth: 420 }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold mb-1">모수</h2>
          <div className="text-muted">모의 수강신청 시스템</div>
        </div>
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h5 className="card-title mb-1">로그인</h5>
            <p className="text-muted small mb-4">등록된 학생·교수 Google 계정으로 로그인하세요.</p>
            <a className="btn btn-outline-dark w-100 d-flex align-items-center justify-content-center gap-2"
               href={USE_MOCK ? undefined : googleLoginUrl}
               onClick={USE_MOCK ? () => onMockLogin('STUDENT') : undefined}>
              <GoogleIcon /> Google 계정으로 로그인
            </a>
            {USE_MOCK && (
              <>
                <hr />
                <p className="text-muted small mb-2 text-center">서버 연결 전 데모 계정</p>
                <div className="row g-2">
                  <div className="col"><button className="btn btn-secondary w-100" onClick={() => onMockLogin('STUDENT')}>학생</button></div>
                  <div className="col"><button className="btn btn-secondary w-100" onClick={() => onMockLogin('PROF')}>교수</button></div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
    </svg>
  )
}
