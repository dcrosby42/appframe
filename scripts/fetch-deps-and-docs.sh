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
  "https://raw.githubusercontent.com/cferdinandi/reef/master/README.md|$DOCS_VENDOR_ROOT/reefjs/homepage.md"
  "https://raw.githubusercontent.com/cferdinandi/reef/master/README.md|$DOCS_VENDOR_ROOT/reefjs/docs.md"
  "https://unpkg.com/navigo/lib/navigo.min.js|$REPO_ROOT/js/vendor/navigo.min.js"
  "https://raw.githubusercontent.com/krasimir/navigo/master/README.md|$DOCS_VENDOR_ROOT/navigo/homepage.md"
  "https://raw.githubusercontent.com/krasimir/navigo/master/DOCUMENTATION.md|$DOCS_VENDOR_ROOT/navigo/docs.md"
  "https://unpkg.com/@picocss/pico/css/pico.min.css|$REPO_ROOT/css/vendor/pico.min.css"
  "https://raw.githubusercontent.com/picocss/pico/master/README.md|$DOCS_VENDOR_ROOT/picocss/homepage.md"
  "https://raw.githubusercontent.com/picocss/pico/master/README.md|$DOCS_VENDOR_ROOT/picocss/docs.md"
  "https://unpkg.com/tinykeys/dist/tinykeys.umd.js|$REPO_ROOT/js/vendor/tinykeys.umd.js"
  "https://raw.githubusercontent.com/jamiebuilds/tinykeys/master/README.md|$DOCS_VENDOR_ROOT/tinykeys/homepage.md"
  "https://raw.githubusercontent.com/jamiebuilds/tinykeys/master/README.md|$DOCS_VENDOR_ROOT/tinykeys/docs.md"
  "https://unpkg.com/flexsearch/dist/flexsearch.bundle.js|$REPO_ROOT/js/vendor/flexsearch.bundle.js"
  "https://raw.githubusercontent.com/nextapps-de/flexsearch/master/README.md|$DOCS_VENDOR_ROOT/flexsearch/homepage.md"
  "https://raw.githubusercontent.com/nextapps-de/flexsearch/master/README.md|$DOCS_VENDOR_ROOT/flexsearch/docs.md"
  "https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js|$REPO_ROOT/js/vendor/marked.esm.js"
  "https://raw.githubusercontent.com/markedjs/marked/master/README.md|$DOCS_VENDOR_ROOT/marked/homepage.md"
  "https://raw.githubusercontent.com/markedjs/marked/master/README.md|$DOCS_VENDOR_ROOT/marked/docs.md"
  "https://unpkg.com/split.js/dist/split.min.js|$REPO_ROOT/js/vendor/split.min.js"
  "https://raw.githubusercontent.com/nathancahill/split/master/README.md|$DOCS_VENDOR_ROOT/splitjs/homepage.md"
  "https://raw.githubusercontent.com/nathancahill/split/master/README.md|$DOCS_VENDOR_ROOT/splitjs/docs.md"
  "https://unpkg.com/lodash/lodash.min.js|$REPO_ROOT/js/vendor/lodash.min.js"
  "https://raw.githubusercontent.com/lodash/lodash/master/README.md|$DOCS_VENDOR_ROOT/lodash/homepage.md"
  "https://raw.githubusercontent.com/lodash/lodash/master/README.md|$DOCS_VENDOR_ROOT/lodash/docs.md"
  "https://unpkg.com/uuid/dist/umd/uuid.min.js|$REPO_ROOT/js/vendor/uuid.min.js"
  "https://raw.githubusercontent.com/uuidjs/uuid/master/README.md|$DOCS_VENDOR_ROOT/uuid/homepage.md"
  "https://raw.githubusercontent.com/uuidjs/uuid/master/README.md|$DOCS_VENDOR_ROOT/uuid/docs.md"
)

for entry in "${entries[@]}"; do
  IFS='|' read -r url target <<<"$entry"
  fetch "$url" "$target"
done
