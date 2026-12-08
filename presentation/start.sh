#!/usr/bin/env bash
set -euo pipefail

case "${1:-}" in
  "") ;;
  --build-only) ;;
  --help|-h)
    printf 'Usage: %s [--build-only]\n' "$0"
    exit 0
    ;;
  *)
    printf 'Usage: %s [--build-only]\n' "$0" >&2
    exit 2
    ;;
esac

for command in git node npm; do
  if ! command -v "$command" >/dev/null; then
    printf 'Missing dependency: %s\n' "$command" >&2
    exit 1
  fi
done

if (( $(node -p "Number(process.versions.node.split('.')[0])") < 22 )); then
  printf 'Quartz requires Node.js 22 or later.\n' >&2
  exit 1
fi

deck_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cache_dir="$deck_dir/.build"
quartz_dir="$cache_dir/quartz"
quartz_commit=4923affa7722dfc751f1074348e6dad214fe0c08
output="$deck_dir/public/index.html"

mkdir -p "$cache_dir"
install_dependencies=false
if [[ ! -d "$quartz_dir/.git" ]]; then
  git init --quiet "$quartz_dir"
fi
if [[ "$(git -C "$quartz_dir" rev-parse --verify HEAD 2>/dev/null || true)" != "$quartz_commit" ]]; then
  git -C "$quartz_dir" fetch --quiet --depth 1 https://github.com/jackyzha0/quartz.git "$quartz_commit"
  git -C "$quartz_dir" -c advice.detachedHead=false checkout --quiet --detach "$quartz_commit"
  install_dependencies=true
fi
if [[ "$install_dependencies" == true || ! -f "$quartz_dir/node_modules/.package-lock.json" ]]; then
  (cd "$quartz_dir" && npm ci --no-audit --no-fund)
fi

cp "$deck_dir/quartz.config.ts" "$deck_dir/deck.ts" "$deck_dir/deck.css" "$deck_dir/deck.js" "$quartz_dir/"
render_dir="$(mktemp -d "$cache_dir/render.XXXXXX")"
trap 'rm -rf -- "$render_dir"' EXIT

(
  cd "$quartz_dir"
  node quartz/bootstrap-cli.mjs build --directory "$deck_dir/content" --output "$render_dir"
)

mkdir -p "$(dirname -- "$output")"
mv -- "$render_dir/index.html" "$output"
printf '\nPresentation ready: %s\n' "$output"

if [[ "${1:-}" != --build-only ]]; then
  if [[ "$(uname -s)" == Darwin ]] && open "$output"; then
    exit 0
  fi
  if command -v xdg-open >/dev/null && xdg-open "$output"; then
    exit 0
  fi
  printf 'Open index.html in your browser.\n'
fi
