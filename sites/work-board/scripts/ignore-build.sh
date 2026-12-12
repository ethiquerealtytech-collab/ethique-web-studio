#!/usr/bin/env bash
# Exit 0 when Vercel should skip the build. Exit 1 when it should build.
# The script always diffs sites/work-board, even if the shell started at the repo root.
set -u
cd "$(dirname "$0")/.."

if [ -z "${VERCEL_GIT_PREVIOUS_SHA:-}" ]; then
  exit 1
fi

git diff --quiet "$VERCEL_GIT_PREVIOUS_SHA" HEAD -- .
