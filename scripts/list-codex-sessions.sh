#!/usr/bin/env bash
set -euo pipefail

SESSIONS_ROOT="${CODEX_HOME:-$HOME/.codex}/sessions"

if [[ ! -d "$SESSIONS_ROOT" ]]; then
  echo "No sessions directory found at $SESSIONS_ROOT" >&2
  exit 1
fi

python3 - <<'PY'
import json
import os
import sys
import glob

root = os.environ.get("CODEX_HOME", os.path.expanduser("~/.codex"))
root = os.path.join(root, "sessions")
files = sorted(glob.glob(os.path.join(root, "**", "*.jsonl"), recursive=True))

if not files:
  print("No session files found.")
  sys.exit(0)

for path in files:
  try:
    with open(path, "r", encoding="utf-8") as f:
      line = f.readline().strip()
  except OSError:
    continue

  if not line:
    continue

  try:
    data = json.loads(line)
  except json.JSONDecodeError:
    continue

  if data.get("type") != "session_meta":
    continue

  payload = data.get("payload", {})
  session_id = payload.get("id", "unknown")
  timestamp = payload.get("timestamp", "unknown")
  cwd = payload.get("cwd", "unknown")
  print(f"{session_id}\t{timestamp}\t{cwd}\t{path}")
PY
