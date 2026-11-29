# 모의 수강신청 - Frontend

React + Vite. 화면은 Notion 스타일.

## 로컬 실행
npm install
npm run dev   # http://localhost:5173

`.env`에 `VITE_API_URL`이 없으면 mock 데이터로 동작한다 (로그인 화면에서 학생/교수 데모 선택).
백엔드 연결 시: `.env`에 `VITE_API_URL=https://<render-주소>` 추가.

## 화면
- 로그인 (Google)
- 학생: 강의 검색·신청 / 내 시간표 (취소, 확정)
- 교수: 강의 개설 / 내 강의 시간표

## Vercel 배포
- Framework: Vite, Root Directory: `frontend`
- Build: `npm run build`, Output: `dist`
- 환경변수: `VITE_API_URL`
