#!/usr/bin/env bash
# Exercise the candidate before publication or the exact public version afterwards.
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d "${TMPDIR:-/tmp}/svg2lottie-consumer.XXXXXXXX")
trap 'rm -rf "$work"' EXIT
cp packages/svg2lottie/smoke/consumer.mts "$work/"
case "$1" in
  candidate)
    files=("$PWD"/packages/svg2lottie/dist/*.tgz)
    [[ ${#files[@]} == 1 && -f "${files[0]}" ]]
    version=$(tar -xOzf "${files[0]}" package/package.json | node -p "JSON.parse(require('node:fs').readFileSync(0, 'utf8')).version")
    args=(--offline "${files[0]}")
    ;;
  registry)
    version=$2
    [[ $version =~ ^[0-9]+\.[0-9]+\.[0-9]+(-(alpha|beta|rc)(\.[0-9]+)?)?$ ]]
    args=(--prefer-online --registry=https://registry.npmjs.org/ "svg2lottie@$version")
    ;;
  *) echo "Usage: $0 candidate | registry VERSION" >&2; exit 2 ;;
esac
cd "$work"
printf '%s\n' '{"private":true,"type":"module"}' > package.json
# The version metadata can reach npm edges before the archive. A cached 404
# can live for five minutes. Only retry missing registry versions or files.
deadline=$((SECONDS + 360))
until npm install --engine-strict --ignore-scripts --no-fund --no-audit "${args[@]}" >install.log 2>&1; do
  if [[ $1 != registry || $SECONDS -ge $deadline ]] ||
    ! grep -Eq 'npm (error|ERR!) code (E404|ETARGET)$' install.log; then
    cat install.log >&2
    exit 1
  fi
  echo "Waiting for svg2lottie@$version to reach the registry edge" >&2
  sleep 20
done
cat install.log
[[ "$(node -p "require('./node_modules/svg2lottie/package.json').version")" == "$version" ]]
node consumer.mts
echo "$(node --version) verified svg2lottie@$version with shared initialization, mixed input and errors"
