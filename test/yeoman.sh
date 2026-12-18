#!/usr/bin/env bash
set -euo pipefail

# Exercise the actual tarballs, including generator discovery before publication.
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT
cli=$(npm pack --silent --pack-destination "$scratch")
adapter=$(npm pack ./yeoman --silent --pack-destination "$scratch")
cd "$scratch"
npm init -y >/dev/null
npm install --no-fund "./$cli" "./$adapter" yo@8
export PATH="$scratch/node_modules/.bin:$PATH"

compare() {
  local name=$1
  shift
  (cd modern && npm create express-no-stress "$name" -- --defaults --skip-install "$@")
  (cd legacy && yo express-no-stress "$name" --defaults --skip-install "$@")
  diff -r "modern/$name" "legacy/$name"
}

mkdir modern legacy
compare demo
test -f legacy/demo/server/index.ts
compare shop --template javascript --description "O'Reilly: #1" --docker --yarn \
  --api-root /shop/v2 --api-version 2.0.0-beta.1+build.2 --linter airbnb
test -f legacy/shop/server/index.js

cd legacy
reject() {
  local expected=$1
  shift
  if yo express-no-stress "$@" --defaults --skip-install >failure.log 2>&1; then
    echo "Unexpected success for $*" >&2
    exit 1
  fi
  if ! grep -Fq "$expected" failure.log || grep -q ERR_INVALID_ARG_TYPE failure.log; then
    cat failure.log >&2
    exit 1
  fi
}
reject EEXIST demo
reject "package name" ../outside
reject "Use yo" alpha beta
reject "typescript or javascript" invalid --template unknown
test ! -e ../outside
test ! -e alpha
test ! -e invalid
diff -r ../modern/demo demo
