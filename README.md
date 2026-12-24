# Openworld Social RPG (Medici)

![openworld-social-rpg](docs/images/cover.png)

> **EN:** A Three.js open-world social RPG with WebSocket multiplayer and a single Node server.

> **TL;DR** — 무엇: Three.js로 만든 브라우저용 오픈월드 소셜 RPG(Medici)로, 게임 정적 파일과 WebSocket 멀티플레이어를 Node 서버 하나(`server.cjs`)가 함께 띄운다.
> 대상: Node.js 18 이상으로 직접 서버를 띄워 친구와 같이 플레이하거나 고정 URL로 배포하려는 사람.
> 핵심: `npm install && npm start` 후 `http://localhost:8080`으로 접속하면 되고, WebSocket을 계속 유지해야 해서 Vercel 단독 배포는 안 되며 Northflank·Oracle Cloud·Render 배포 절차가 정리돼 있다.

Three.js 기반 오픈월드 소셜 RPG. WebSocket 멀티플레이어와 통합 서버(`server.cjs`)를 포함합니다.

## 한눈에 보는 동작

<img src="docs/tour/tour.gif" alt="브라우저에서 같이 하는 RPG — 서버 하나가 게임 파일을 보내고, 플레이어끼리의 움직임도 이어 준다" width="960">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/tour/map-dark.png">
  <img src="docs/tour/map-light.png" alt="브라우저에서 같이 하는 RPG — 서버 하나가 게임 파일을 보내고, 플레이어끼리의 움직임도 이어 준다">
</picture>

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

### 2) Oracle Cloud (영구 무료 VPS) — 상세 가이드

슬립 없음 · 고정 IP · WebSocket 지원 · **Always Free는 $0**

카드는 **본인 확인용**이며, Always Free 리소스만 쓰면 과금되지 않습니다.

#### A. Oracle 가입 & VM 만들기

1. https://cloud.oracle.com → **Sign Up**
2. 국가/이름/이메일/카드 입력 (Always Free 한도 내면 청구 없음)
3. 로그인 → **Create a VM instance**

| 항목 | 설정 |
|------|------|
| Name | `medici-rpg` |
| Image | **Ubuntu 22.04** 또는 24.04 |
| Shape | **VM.Standard.A1.Flex** (Ampere, **Always Free-eligible**) |
| OCPU / Memory | **2 OCPU, 12 GB** (게임 서버에 충분; 전부 4/24 써도 무료) |
| Networking | Public IPv4 **Create new reserved public IP** ← 고정 IP |
| SSH keys | **Generate a key pair** → `.key` 파일 **반드시 저장** |

4. **Create**

> **Out of capacity** 오류가 나면 리전을 바꿔 다시 시도 (예: Seoul 실패 → Tokyo / Osaka).

#### B. 방화벽(Oracle 콘솔) — 포트 8080 열기

VM만 만들면 외부에서 접속이 **막혀 있습니다**. Oracle VCN 방화벽 설정이 필요합니다.

1. VM 상세 → **Primary VNIC** → 서브넷/VCN 이름 클릭
2. **Security Lists** → **Default Security List**
3. **Add Ingress Rules**:

| Source CIDR | IP Protocol | Destination Port |
|-------------|-------------|------------------|
| `0.0.0.0/0` | TCP | `8080` |

(SSH용으로 `22` 포트도 본인 IP만 열어 두는 것을 권장)

#### C. VM 접속 (Windows)

PowerShell에서 (키 파일 경로·IP는 본인 값으로):

```powershell
ssh -i "C:\Users\<user>\Downloads\ssh-key-2026-08-30.key" ubuntu@123.456.789.012
```

Oracle 콘솔 → VM → **Public IP address** 확인.

#### D. 게임 서버 설치 (자동 스크립트)

VM에 접속한 뒤:

```bash
git clone https://github.com/kims6305-bjk/openworld-social-rpg.git
cd openworld-social-rpg
bash scripts/oracle-setup.sh
```

스크립트가 Node.js 설치 → 빌드 → **systemd** 등록 → 재부팅 후에도 자동 실행까지 처리합니다.

상태 확인:

```bash
sudo systemctl status medici-rpg
curl http://localhost:8080/health
```

#### E. 접속 주소 (친구에게 공유)

```
http://VM_PUBLIC_IP:8080
```

예: `http://123.456.789.012:8080`

- IP는 **Reserved Public IP**라 재부팅해도 **변하지 않음**
- PC 끄거나 터널 필요 없음
- HTTPS는 없음 (HTTP). 도메인이 있으면 Cloudflare로 무료 HTTPS 가능

#### F. 코드 업데이트 후 재배포

```bash
cd ~/openworld-social-rpg
git pull origin main
npm ci && npm run build
sudo systemctl restart medici-rpg
```

#### 문제 해결

| 증상 | 해결 |
|------|------|
| SSH 접속 안 됨 | 키 경로·IP 확인, Security List에 22번 포트 |
| 사이트 안 열림 | Security List **8080** 확인, `sudo systemctl status medici-rpg` |
| ARM VM 생성 실패 | 다른 리전 시도 |
| WebSocket만 안 됨 | `http://IP:8080` 으로 접속 (https 아님) |

---

### 3) Render (슬립 있음 — 차선책)

`render.yaml` 포함. 무료 플랜은 15분 미접속 시 슬립됩니다.

우회: [cron-job.org](https://cron-job.org)에서 5분마다 `https://your-app.onrender.com/health` 호출 → 슬립 방지 (월 750시간 한도에 거의 꽉 참).

---

### 로컬 PC + 고정 주소 (무료)

- **도메인 + Cloudflare Named Tunnel**: PC 켜 둘 때 `game.내도메인.com` 고정 (터널 무료)
- **공유기 포트포워딩 + DuckDNS**: `http://mygame.duckdns.org:8080` (HTTPS 없음, PC 24시간 필요)

## FAQ

### Three.js 멀티플레이어 게임을 로컬에서 어떻게 실행하나?
Node.js 18 이상에서 `npm install` 후 `npm start`를 실행하고 `http://localhost:8080`에 접속한다. 개발 중에는 `npm start`와 `npm run dev`(Vite, 5173)를 함께 띄운다.

### Vercel에 배포할 수 있나?
단독으로는 안 된다. Vercel은 정적 사이트와 짧은 서버리스 함수용인데 이 게임은 `server.cjs`가 WebSocket을 계속 유지해야 하므로, 슬립 없는 Northflank(권장)나 Oracle Cloud Always Free VM에 배포한다.

### 친구에게 고정 주소로 공유하려면?
Northflank에서 저장소 루트 `Dockerfile`로 배포하고 8080 포트를 열면 `*.code.run` 고정 URL이 생긴다. Oracle Cloud에서는 Reserved Public IP로 `http://VM_PUBLIC_IP:8080`을 공유하면 된다.
