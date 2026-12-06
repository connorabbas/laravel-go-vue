#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

echo '==> System packages'
sudo apt-get update
sudo apt-get install -y --no-install-recommends \
    git openssh-client curl ca-certificates xz-utils unzip postgresql-client lazygit

echo '==> Laravel CLI'
curl -fsSL https://laravel.com/install.sh | sh

echo '==> AI coding tools'
# curl -fsSL https://claude.ai/install.sh | bash
curl -fsSL https://opencode.ai/v2/install | bash

echo '==> Toolchain check'
go version
echo "GOMODCACHE=$(go env GOMODCACHE)  GOCACHE=$(go env GOCACHE)"
echo "node $(node -v)  npm $(npm -v)"
"$HOME/.laravel/bin/laravel" --version
# "$HOME/.local/bin/claude" --version
"$HOME/.opencode/bin/opencode" --version || opencode --version
pg_isready -h postgres -U "${DB_USERNAME:-laravel}"

echo '==> Project dependencies'
go mod download
npm ci

echo '==> Done'
