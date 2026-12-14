#!/usr/bin/env bash
# Exit 0 when Vercel should skip the build. Exit 1 when it should build.
# The script always diffs sites/work-board, even if the shell started at the repo root.
set -u
cd "$(dirname "$0")/.."

# Set WORK_BOARD_FORCE_BUILD=1 on Vercel to rebuild after an env var change.
if [ "${WORK_BOARD_FORCE_BUILD:-}" = "1" ]; then
  exit 1
fi

if [ -z "${VERCEL_GIT_PREVIOUS_SHA:-}" ]; then
  exit 1
fi

git diff --quiet "$VERCEL_GIT_PREVIOUS_SHA" HEAD -- .
