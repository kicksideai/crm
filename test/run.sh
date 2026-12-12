#!/usr/bin/env bash
# Boots the harness against a mirror of the module source.
#
# Two loader behaviours force the mirror instead of replacing against "..":
#   * replacement trees are digested and refused when they change mid-boot,
#     and this workspace writes its .wippy state inside the repo;
#   * changeset expansion applies the module manifest's publish filters, so
#     exclude_meta drops every co-located meta.type=test entry before the
#     runner can discover it. The mirror is a dev-mode copy, so it drops the
#     publish-only exclude_meta block while the module keeps it.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
"$HERE/prepare.sh"
cd "$HERE"
mkdir -p "$HERE/.wippy"
SQLITE_PATH="$(mktemp "$HERE/.wippy/crm-test.XXXXXX.sqlite")"
OUTPUT="$(mktemp "$HERE/.wippy/crm-suite.XXXXXX.log")"
TEST_ENV_PATH="$(mktemp "$HERE/.wippy/crm-env.XXXXXX")"
cleanup() {
  rm -f -- "$SQLITE_PATH" "$SQLITE_PATH-wal" "$SQLITE_PATH-shm" "$OUTPUT" "$TEST_ENV_PATH"
}
trap cleanup EXIT
# Core seals its projection freshness key with the application key. Set the
# key before boot and keep it stable across every suite and projector worker.
printf 'ENCRYPTION_KEY=%s\n' "$(printf 'ab%.0s' {1..32})" > "$TEST_ENV_PATH"
set +e
# The key-owner suite verifies that the file value takes precedence over the process value.
ENCRYPTION_KEY="$(printf '00%.0s' {1..32})" wippy test "$@" \
  --set "vars.sqlite_path=$SQLITE_PATH" --set "vars.test_env_path=$TEST_ENV_PATH" 2>&1 | tee "$OUTPUT"
status=${PIPESTATUS[0]}
set -e

if [ "$status" -ne 0 ] || grep -q 'FAILED' "$OUTPUT" || ! grep -q 'PASSED' "$OUTPUT"; then
  echo "wippy test did not report a passing suite" >&2
  exit 1
fi
