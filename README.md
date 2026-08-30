# Openworld Social RPG (Medici)

Three.js 기반 오픈월드 소셜 RPG. WebSocket 멀티플레이어와 통합 서버(`server.cjs`)를 포함합니다.

## 요구 사항

- Node.js 18 이상

## 빠른 실행 (프로덕션)

```bash
npm install
npm start
```

브라우저에서 `http://localhost:8080` 으로 접속합니다.

## 개발 모드

터미널 2개를 사용합니다.

```bash
# 터미널 1 — WebSocket 릴레이 + 정적 서버
npm start

# 터미널 2 — Vite 개발 서버 (HMR)
npm run dev
```

`http://localhost:5173` 에서 게임을 플레이합니다. `/ws` 는 Vite 프록시를 통해 8080 포트 서버로 연결됩니다.

## 빌드

소스 변경 후 배포용 정적 파일을 다시 생성합니다.

```bash
npm run build
npm start
```

## 스크립트

| 명령 | 설명 |
|------|------|
| `npm run dev` | Vite 개발 서버 (5173) |
| `npm run build` | `dist/` 생성 |
| `npm run preview` | 빌드 결과 미리보기 |
| `npm start` | 통합 서버 (8080, 게임 + WebSocket) |

## 환경 변수

| 변수 | 기본값 | 설명 |
|------|--------|------|
| `PORT` | `8080` | 서버 포트 |

## 고정 URL로 배포 (Render, 권장)

임시 터널(Cloudflare quick tunnel, localtunnel)은 **재시작할 때마다 주소가 바뀝니다.**  
친구와 계속 같은 주소로 접속하려면 Render에 배포하세요.

**고정 주소:** `https://openworld-social-rpg.onrender.com`

### 1회 설정

1. [Render](https://render.com) 가입 (GitHub 연동)
2. **New → Blueprint**
3. 저장소 `kims6305-bjk/openworld-social-rpg` 선택
4. `render.yaml` 적용 확인 후 **Apply**

배포가 끝나면 위 URL로 접속합니다. GitHub에 push할 때마다 자동 재배포됩니다.

### 참고

- 무료 플랜은 **15분 미접속 시 슬립** → 첫 접속 시 30초~1분 정도 깨어남
- WebSocket 멀티플레이어(`/ws`) 지원
- 커스텀 도메인은 Render Dashboard → Settings → Custom Domains에서 연결 가능
