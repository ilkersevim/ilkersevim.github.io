#!/usr/bin/env bash
# Fast-forward the deployment repositories to a commit of this repository.
#
#   ilkersevim/ilkersevim.github.io  live site (its own Pages workflow builds and deploys)
#   redjadet/redjadet.github.io      legacy user site (its Pages workflow publishes redirect-usersite/)
#
# Inputs (environment):
#   SHA                  commit to publish (required)
#   ORGSITE_DEPLOY_KEY   private SSH deploy key with write access to the org site repo
#   USERSITE_DEPLOY_KEY  private SSH deploy key with write access to the user site repo
#   DRY_RUN              "true" runs `git push --dry-run`
#   BASE_REF             ref that must contain SHA (default: origin/main)
set -euo pipefail

: "${SHA:?SHA is required}"
DRY_RUN="${DRY_RUN:-false}"
BASE_REF="${BASE_REF:-origin/main}"

ORGSITE_URL="${ORGSITE_URL:-git@github.com:ilkersevim/ilkersevim.github.io.git}"
USERSITE_URL="${USERSITE_URL:-git@github.com:redjadet/redjadet.github.io.git}"

# A newer commit on main will be synced by its own run; pushing an older one would be rejected.
if git rev-parse --verify --quiet "$BASE_REF" >/dev/null; then
  tip="$(git rev-parse "$BASE_REF")"
  if [ "$tip" != "$SHA" ] && git merge-base --is-ancestor "$SHA" "$tip"; then
    echo "::notice::$SHA is superseded by $tip; the run for the newer commit publishes it."
    exit 0
  fi
fi

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
chmod 700 "$work"

# GitHub's published SSH host key (ED25519, SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU).
echo 'github.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl' > "$work/known_hosts"

failed=0
publish() {
  local name="$1" url="$2" key="$3"
  if [ -z "$key" ]; then
    echo "::error::Missing deploy key secret for $name"
    failed=1
    return
  fi
  local keyfile="$work/$name.key"
  printf '%s\n' "$key" > "$keyfile"
  chmod 600 "$keyfile"
  local flags=()
  [ "$DRY_RUN" = "true" ] && flags+=(--dry-run)
  echo "==> $name ($url) <- $SHA${flags[*]:+ (dry run)}"
  if ! GIT_SSH_COMMAND="ssh -F /dev/null -o ControlPath=none -i $keyfile -o IdentitiesOnly=yes -o UserKnownHostsFile=$work/known_hosts -o StrictHostKeyChecking=yes" \
      git push "${flags[@]+"${flags[@]}"}" "$url" "$SHA:refs/heads/main"; then
    echo "::error::Push to $name failed (diverged history, revoked deploy key or permissions)"
    failed=1
  fi
}

publish orgsite "$ORGSITE_URL" "${ORGSITE_DEPLOY_KEY:-}"
publish usersite "$USERSITE_URL" "${USERSITE_DEPLOY_KEY:-}"

exit "$failed"
