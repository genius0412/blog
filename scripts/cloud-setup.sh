#!/usr/bin/env bash
# Prepares a fresh cloud session (Ubuntu, x86-64) for the weekly check in
# docs/keeping-current.md: installs dependencies and tectonic, which builds the
# résumé. Not needed on Dohun's computer.
#
#   bash scripts/cloud-setup.sh && export PATH="$HOME/.local/bin:$PATH"

set -euo pipefail
cd "$(dirname "$0")/.."

VERSION=0.17.0
SHA256=8533d07f9ccbd7a65824b9e0459041bca34af1eb33daba48f59215593753a3b7
FILE="tectonic-$VERSION-x86_64-unknown-linux-musl.tar.gz"

install_tectonic() {
	local tmp
	tmp=$(mktemp -d)
	curl -fsSL --retry 3 -o "$tmp/$FILE" \
		"https://github.com/tectonic-typesetting/tectonic/releases/download/tectonic%40$VERSION/$FILE"
	echo "$SHA256  $tmp/$FILE" | sha256sum -c -
	mkdir -p "$HOME/.local/bin"
	tar -xzf "$tmp/$FILE" -C "$HOME/.local/bin" tectonic
	rm -rf "$tmp"
	"$HOME/.local/bin/tectonic" --version
}

install_tectonic &
tectonic_job=$!
yarn install --frozen-lockfile --non-interactive --silent
wait "$tectonic_job"
echo "Ready."
