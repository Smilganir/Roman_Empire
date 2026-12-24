#!/usr/bin/env bash
# Publish a built site to the gh-pages branch.
#   production <dist-dir>           replace the site root, keep preview/
#   preview <dist-dir> <pr-number>  replace preview/<pr-number>/
#   remove-preview <pr-number>      delete preview/<pr-number>/
set -euo pipefail

MODE=${1:-}
ROOT=$(git rev-parse --show-toplevel)
WORKDIR=$(mktemp -d)

cleanup() {
  git -C "$ROOT" worktree remove --force "$WORKDIR" >/dev/null 2>&1 || true
  rm -rf "$WORKDIR"
}
trap cleanup EXIT

git -C "$ROOT" fetch origin gh-pages >/dev/null 2>&1 || true

if git -C "$ROOT" rev-parse --verify origin/gh-pages >/dev/null 2>&1; then
  git -C "$ROOT" worktree add -B gh-pages "$WORKDIR" origin/gh-pages
else
  git -C "$ROOT" worktree add --detach "$WORKDIR" HEAD
  git -C "$WORKDIR" checkout --orphan gh-pages
  git -C "$WORKDIR" rm -rf . >/dev/null 2>&1 || true
  find "$WORKDIR" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
fi

touch "$WORKDIR/.nojekyll"

case "$MODE" in
  production)
    DIST=${2:?dist directory required}
    find "$WORKDIR" -mindepth 1 -maxdepth 1 \
      ! -name .git ! -name preview ! -name .nojekyll \
      -exec rm -rf {} +
    cp -a "$DIST"/. "$WORKDIR"/
    MESSAGE="deploy: publish production site to gh-pages"
    ;;
  preview)
    DIST=${2:?dist directory required}
    PR=${3:?pull request number required}
    mkdir -p "$WORKDIR/preview"
    rm -rf "$WORKDIR/preview/$PR"
    mkdir -p "$WORKDIR/preview/$PR"
    cp -a "$DIST"/. "$WORKDIR/preview/$PR"/
    MESSAGE="deploy: publish preview for pull request #${PR}"
    ;;
  remove-preview)
    PR=${2:?pull request number required}
    rm -rf "$WORKDIR/preview/$PR"
    MESSAGE="deploy: remove preview for pull request #${PR}"
    ;;
  *)
    echo "usage: $0 production <dist> | preview <dist> <pr> | remove-preview <pr>" >&2
    exit 1
    ;;
esac

git -C "$WORKDIR" add -A
if git -C "$WORKDIR" diff --cached --quiet; then
  echo "gh-pages already up to date"
  exit 0
fi

git -C "$WORKDIR" \
  -c user.name="github-actions[bot]" \
  -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
  commit -m "$MESSAGE"
git -C "$WORKDIR" push origin gh-pages
