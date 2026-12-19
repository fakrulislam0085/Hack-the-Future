#!/bin/sh
cd "$(dirname "$0")" && rm -rf .hyperframes/artifacts/snapshots && npx --yes hyperframes snapshot --at "$1" 2>&1 | grep -iE "error|fail|warn" ; ls .hyperframes/artifacts/snapshots/*/ | head -30
