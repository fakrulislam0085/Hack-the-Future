#!/bin/sh
# rebuilds the two screens from src/ (only needed after a change): npm i three esbuild @mediapipe/tasks-vision, then sh build.sh
cd "$(dirname "$0")" || exit 1
for f in app app-camera; do ${ESBUILD:-npx esbuild} src/$f.js --bundle --minify --format=iife --outfile=web/$f.js --log-level=warning || exit 1; done
