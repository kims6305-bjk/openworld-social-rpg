#!/usr/bin/env bash
# Oracle Cloud Ubuntu VM에서 1회 실행
# 사용: bash scripts/oracle-setup.sh
set -euo pipefail

APP_DIR="${HOME}/openworld-social-rpg"
REPO="${REPO:-https://github.com/kims6305-bjk/openworld-social-rpg.git}"
PORT="${PORT:-8080}"

echo "==> Node.js 20 설치"
if ! command -v node >/dev/null 2>&1; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
  sudo apt-get install -y nodejs git
fi

echo "==> 저장소 clone / 업데이트"
if [ -d "$APP_DIR/.git" ]; then
  cd "$APP_DIR"
  git pull origin main
else
  git clone "$REPO" "$APP_DIR"
  cd "$APP_DIR"
fi

echo "==> 빌드"
npm ci
npm run build

echo "==> systemd 서비스 등록"
sudo cp deploy/medici-rpg.service /etc/systemd/system/medici-rpg.service
sudo sed -i "s|/home/ubuntu/openworld-social-rpg|${APP_DIR}|g" /etc/systemd/system/medici-rpg.service
sudo sed -i "s|Environment=PORT=8080|Environment=PORT=${PORT}|g" /etc/systemd/system/medici-rpg.service
sudo systemctl daemon-reload
sudo systemctl enable medici-rpg
sudo systemctl restart medici-rpg

echo "==> 방화벽(UFW) 포트 ${PORT} 허용"
if command -v ufw >/dev/null 2>&1; then
  sudo ufw allow "${PORT}/tcp" || true
fi

echo ""
echo "완료. 상태 확인: sudo systemctl status medici-rpg"
echo "접속: http://$(curl -s ifconfig.me 2>/dev/null || echo 'VM_PUBLIC_IP'):${PORT}"
