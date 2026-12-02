#!/usr/bin/env bash
# Build sat-prime and commit the built package as an orphan commit tagged dist-v<version>.
# Usage: scripts/release.sh [remote-url]   (pushes only when a remote is given)
set -euo pipefail
cd "$(dirname "$0")/.."
version=$(node -p "require('./projects/sat-prime/package.json').version")
tag="dist-v$version"
npm run build:lib
cd dist/sat-prime
rm -rf .git
git init -q && git add -A && git -c user.name=sat-prime -c user.email=noreply@invalid commit -qm "sat-prime $version"
git tag "$tag"
if [ -n "${1:-}" ]; then git push "$1" "refs/tags/$tag"; else echo "Built $tag locally in dist/sat-prime (not pushed). Push: scripts/release.sh <remote-url>"; fi
