#!/bin/sh
# Fails if wording that must not be published appears in the site source.
# See docs/superpowers/specs/2026-12-02-staff-positioning-redesign-design.md
cd "$(dirname "$0")/.." || exit 2
PATTERN='0-day|zero-day mttr|cleo|58,000|HIPPA|1,868|99\.94|principal engineer at|staff engineer at'
if grep -rniE "$PATTERN" src index.html scripts/og-template.html public/llms.txt; then
  echo "check-content: banned wording found" >&2
  exit 1
fi
echo "check-content: clean"
