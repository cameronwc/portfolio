#!/bin/sh
# Builds the site, serves it locally and prints /resume/ to the committed PDF.
# The trailing slash matters: vite preview serves the home page for /resume.
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PORT="${PORT:-4179}"
OUT="public/Cameron_Cooper_Resume.pdf"

npm run build
npx vite preview --port "$PORT" --strictPort >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null' EXIT

i=0
until curl -fs "http://localhost:$PORT/" >/dev/null; do
  i=$((i + 1))
  [ "$i" -gt 50 ] && echo "preview server did not start" >&2 && exit 1
  sleep 0.2
done

"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=8000 --print-to-pdf="$OUT" \
  "http://localhost:$PORT/resume/" 2>/dev/null
echo "wrote $OUT"
