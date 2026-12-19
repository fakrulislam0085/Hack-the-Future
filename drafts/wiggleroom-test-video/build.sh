#!/bin/sh
# the "&" in the parent folder name breaks npx shims, so call esbuild directly
cd "$(dirname "$0")" && node_modules/@esbuild/win32-x64/esbuild.exe src/scene.js --bundle --minify --format=iife --loader:.json=json --outfile=assets/scene.bundle.js --log-level=warning
