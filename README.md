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

## 고정 URL로 배포

임시 터널(Cloudflare quick tunnel)은 재시작할 때마다 주소가 바뀝니다.

### Vercel은 왜 안 되나?

Vercel은 **정적 사이트 + 짧은 서버리스 함수**용입니다. 이 게임은 `server.cjs`로 **WebSocket을 24시간 유지**해야 해서 Vercel 단독 배포는 불가능합니다. (프론트만 Vercel + WS는 다른 서버 → 주소가 둘로 나뉨)

### 무료 호스팅 비교

| 플랫폼 | 슬립 | 고정 URL | WebSocket | 난이도 |
|--------|------|----------|-----------|--------|
| **Northflank** (권장) | 없음 | `*.code.run` | O | 쉬움 |
| **Oracle Cloud** | 없음 | 고정 IP | O | 어려움 |
| Render | 15분 후 슬립 | `*.onrender.com` | O | 쉬움 |
| Fly.io | 무료 티어 없음 | — | O | — |
| ngrok 고정 도메인 | 없음 | 유료 | O | — |

---

### 1) Northflank (슬립 없음, 무료, 권장)

[Northflank](https://northflank.com) Sandbox: **2개 서비스 항상 켜짐**, WebSocket 지원, GitHub 자동 배포.

1. [Northflank](https://app.northflank.com) 가입 → GitHub 연동
2. **Create project** → **Create new service** → **Combined service**
3. 저장소 `kims6305-bjk/openworld-social-rpg` 연결, 브랜치 `main`
4. Build: **Dockerfile** (저장소 루트 `Dockerfile` 자동 사용)
5. **Ports & DNS** → HTTP 공개 포트 **8080** 추가
6. 배포 완료 후 `https://서비스명--프로젝트명--xxxx.code.run` 주소가 **고정 URL**

친구에게 이 URL만 공유하면 됩니다.

---

### 2) Oracle Cloud (영구 무료 VPS)

슬립 없이 24/7, ARM 4코어·24GB RAM **영구 무료**. 대신 SSH로 직접 설정해야 합니다.

1. [Oracle Cloud](https://cloud.oracle.com) 가입 (카드 인증만, Always Free는 과금 없음)
2. **VM.Standard.A1.Flex** (Always Free) Ubuntu VM 생성
3. **Reserved Public IP** 할당 (재부팅해도 IP 고정)
4. 보안 목록에서 포트 **8080** (또는 80/443) 개방
5. VM에서:

```bash
git clone https://github.com/kims6305-bjk/openworld-social-rpg.git
cd openworld-social-rpg
npm install && npm run build
PORT=8080 npm start
```

`systemd`로 등록하면 재부팅 후에도 자동 실행됩니다.  
도메인이 있으면 Cloudflare Tunnel로 `game.내도메인.com` 연결 가능 (무료).

---

### 3) Render (슬립 있음 — 차선책)

`render.yaml` 포함. 무료 플랜은 15분 미접속 시 슬립됩니다.

우회: [cron-job.org](https://cron-job.org)에서 5분마다 `https://your-app.onrender.com/health` 호출 → 슬립 방지 (월 750시간 한도에 거의 꽉 참).

---

### 로컬 PC + 고정 주소 (무료)

- **도메인 + Cloudflare Named Tunnel**: PC 켜 둘 때 `game.내도메인.com` 고정 (터널 무료)
- **공유기 포트포워딩 + DuckDNS**: `http://mygame.duckdns.org:8080` (HTTPS 없음, PC 24시간 필요)
