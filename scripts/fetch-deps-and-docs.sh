#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)

mkdir -p "$REPO_ROOT/js/vendor" "$REPO_ROOT/css/vendor" "$REPO_ROOT/docs"
mkdir -p "$REPO_ROOT/docs/reefjs" \
  "$REPO_ROOT/docs/navigo" \
  "$REPO_ROOT/docs/picocss" \
  "$REPO_ROOT/docs/tinykeys" \
  "$REPO_ROOT/docs/flexsearch" \
  "$REPO_ROOT/docs/marked" \
  "$REPO_ROOT/docs/splitjs" \
  "$REPO_ROOT/docs/lodash" \
  "$REPO_ROOT/docs/uuid"

curl -fL --show-error "https://unpkg.com/reefjs/dist/reef.min.js" -o "$REPO_ROOT/js/vendor/reef.min.js"
curl -fL --show-error "https://reefjs.com" -o "$REPO_ROOT/docs/reefjs/homepage.html"
curl -fL --show-error "https://reefjs.com" -o "$REPO_ROOT/docs/reefjs/docs.html"

curl -fL --show-error "https://unpkg.com/navigo/lib/navigo.min.js" -o "$REPO_ROOT/js/vendor/navigo.min.js"
curl -fL --show-error "https://krasimir.github.io/navigo/" -o "$REPO_ROOT/docs/navigo/homepage.html"
curl -fL --show-error "https://krasimir.github.io/navigo/" -o "$REPO_ROOT/docs/navigo/docs.html"

curl -fL --show-error "https://unpkg.com/@picocss/pico/css/pico.min.css" -o "$REPO_ROOT/css/vendor/pico.min.css"
curl -fL --show-error "https://picocss.com" -o "$REPO_ROOT/docs/picocss/homepage.html"
curl -fL --show-error "https://picocss.com/docs/" -o "$REPO_ROOT/docs/picocss/docs.html"

curl -fL --show-error "https://unpkg.com/tinykeys/dist/tinykeys.umd.js" -o "$REPO_ROOT/js/vendor/tinykeys.umd.js"
curl -fL --show-error "https://github.com/jamiebuilds/tinykeys" -o "$REPO_ROOT/docs/tinykeys/homepage.html"
curl -fL --show-error "https://github.com/jamiebuilds/tinykeys#readme" -o "$REPO_ROOT/docs/tinykeys/docs.html"

curl -fL --show-error "https://unpkg.com/flexsearch/dist/flexsearch.bundle.js" -o "$REPO_ROOT/js/vendor/flexsearch.bundle.js"
curl -fL --show-error "https://github.com/nextapps-de/flexsearch" -o "$REPO_ROOT/docs/flexsearch/homepage.html"
curl -fL --show-error "https://github.com/nextapps-de/flexsearch#readme" -o "$REPO_ROOT/docs/flexsearch/docs.html"

curl -fL --show-error "https://unpkg.com/marked/marked.min.js" -o "$REPO_ROOT/js/vendor/marked.min.js"
curl -fL --show-error "https://marked.js.org" -o "$REPO_ROOT/docs/marked/homepage.html"
curl -fL --show-error "https://marked.js.org" -o "$REPO_ROOT/docs/marked/docs.html"

curl -fL --show-error "https://unpkg.com/split.js/dist/split.min.js" -o "$REPO_ROOT/js/vendor/split.min.js"
curl -fL --show-error "https://split.js.org" -o "$REPO_ROOT/docs/splitjs/homepage.html"
curl -fL --show-error "https://split.js.org" -o "$REPO_ROOT/docs/splitjs/docs.html"

curl -fL --show-error "https://unpkg.com/lodash/lodash.min.js" -o "$REPO_ROOT/js/vendor/lodash.min.js"
curl -fL --show-error "https://lodash.com" -o "$REPO_ROOT/docs/lodash/homepage.html"
curl -fL --show-error "https://lodash.com/docs/" -o "$REPO_ROOT/docs/lodash/docs.html"

curl -fL --show-error "https://unpkg.com/uuid/dist/umd/uuid.min.js" -o "$REPO_ROOT/js/vendor/uuid.min.js"
curl -fL --show-error "https://github.com/uuidjs/uuid" -o "$REPO_ROOT/docs/uuid/homepage.html"
curl -fL --show-error "https://github.com/uuidjs/uuid#readme" -o "$REPO_ROOT/docs/uuid/docs.html"
