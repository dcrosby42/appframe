#!/usr/bin/env bash
set -euo pipefail
set -x

REPO_ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
DOCS_VENDOR_ROOT=$REPO_ROOT/docs/vendor

mkdir -p "$REPO_ROOT/js/vendor" "$REPO_ROOT/css/vendor" "$DOCS_VENDOR_ROOT"
mkdir -p $DOCS_VENDOR_ROOT

fetch() {
  local url="$1"
  local target="$2"
  local basename
  local error_file
  local stderr_file
  basename="$(basename "$target")"
  error_file="$(dirname "$target")/error_${basename}.txt"
  stderr_file="$(mktemp)"
  mkdir -p "$(dirname "$target")"
  if ! curl -fL --show-error "$url" -o "$target" 2>"$stderr_file"; then
    cat "$stderr_file" >"$error_file"
  fi
  rm -f "$stderr_file"
}

entries=(
  "https://unpkg.com/reefjs/dist/reef.min.js|$REPO_ROOT/js/vendor/reef.min.js"
  "https://reefjs.com|$DOCS_VENDOR_ROOT/reefjs/homepage.html"
  "https://reefjs.com|$DOCS_VENDOR_ROOT/reefjs/docs.html"
  "https://unpkg.com/navigo/lib/navigo.min.js|$REPO_ROOT/js/vendor/navigo.min.js"
  "https://github.com/krasimir/navigo|$DOCS_VENDOR_ROOT/navigo/homepage.html"
  "https://github.com/krasimir/navigo/blob/master/DOCUMENTATION.md|$DOCS_VENDOR_ROOT/navigo/docs.html"
  "https://unpkg.com/@picocss/pico/css/pico.min.css|$REPO_ROOT/css/vendor/pico.min.css"
  "https://picocss.com|$DOCS_VENDOR_ROOT/picocss/homepage.html"
  "https://picocss.com/docs/|$DOCS_VENDOR_ROOT/picocss/docs.html"
  "https://unpkg.com/tinykeys/dist/tinykeys.umd.js|$REPO_ROOT/js/vendor/tinykeys.umd.js"
  "https://github.com/jamiebuilds/tinykeys|$DOCS_VENDOR_ROOT/tinykeys/homepage.html"
  "https://github.com/jamiebuilds/tinykeys#readme|$DOCS_VENDOR_ROOT/tinykeys/docs.html"
  "https://unpkg.com/flexsearch/dist/flexsearch.bundle.js|$REPO_ROOT/js/vendor/flexsearch.bundle.js"
  "https://github.com/nextapps-de/flexsearch|$DOCS_VENDOR_ROOT/flexsearch/homepage.html"
  "https://github.com/nextapps-de/flexsearch#readme|$DOCS_VENDOR_ROOT/flexsearch/docs.html"
  "https://unpkg.com/marked/marked.min.js|$REPO_ROOT/js/vendor/marked.min.js"
  "https://marked.js.org|$DOCS_VENDOR_ROOT/marked/homepage.html"
  "https://marked.js.org|$DOCS_VENDOR_ROOT/marked/docs.html"
  "https://unpkg.com/split.js/dist/split.min.js|$REPO_ROOT/js/vendor/split.min.js"
  "https://split.js.org|$DOCS_VENDOR_ROOT/splitjs/homepage.html"
  "https://split.js.org|$DOCS_VENDOR_ROOT/splitjs/docs.html"
  "https://unpkg.com/lodash/lodash.min.js|$REPO_ROOT/js/vendor/lodash.min.js"
  "https://lodash.com|$DOCS_VENDOR_ROOT/lodash/homepage.html"
  "https://lodash.com/docs/|$DOCS_VENDOR_ROOT/lodash/docs.html"
  "https://unpkg.com/uuid/dist/umd/uuid.min.js|$REPO_ROOT/js/vendor/uuid.min.js"
  "https://github.com/uuidjs/uuid|$DOCS_VENDOR_ROOT/uuid/homepage.html"
  "https://github.com/uuidjs/uuid#readme|$DOCS_VENDOR_ROOT/uuid/docs.html"
)

for entry in "${entries[@]}"; do
  IFS='|' read -r url target <<<"$entry"
  fetch "$url" "$target"
done
