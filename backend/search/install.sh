#!/bin/sh
# Run as root from a trusted checkout on Debian 13 x86-64.
set -eu
cd "$(dirname "$0")"
test "$(id -u)" = 0
test "$(uname -m)" = x86_64
base=/opt/sakura-search
install -d -m 0755 "$base" "$base/models" "$base/seed"
getent passwd sakura-search >/dev/null || useradd --system --no-create-home \
  --home-dir /var/lib/sakura-search --shell /usr/sbin/nologin sakura-search

download_verified() {
  url=$1
  dst=$2
  checksum=$3
  if ! test -f "$dst"; then
    curl -fL --proto '=https' --proto-redir '=https' --retry 2 --max-time 900 -o "$dst.part" "$url"
    echo "$checksum  $dst.part" | sha256sum -c -
    mv "$dst.part" "$dst"
  fi
  echo "$checksum  $dst" | sha256sum -c -
  chmod 0644 "$dst"
}

if ! test -x "$base/llama-b13171/llama-server"; then
  archive=llama-b13171-bin-ubuntu-x64.tar.gz
  download_verified "https://github.com/ggml-org/llama.cpp/releases/download/b13171/$archive" \
    "$base/$archive" 9dfd06783e12d2d03db426fa77497f380acea847b8b3ce1c24b9d6b11b401e9b
  tar --no-same-owner -xzf "$base/$archive" -C "$base"
fi
model=gemma-4-E2B-it-Q4_K_M.gguf
download_verified "https://huggingface.co/unsloth/gemma-4-E2B-it-GGUF/resolve/0314792d7f1f7e229411f620751375812bb9faf2/$model" \
  "$base/models/$model" 740185b21d22ceb83a11c3aa62ad5842ef32c70f6096d756bbee85a1e4ec34b8
"$base/llama-b13171/llama-server" --version
install -m 0644 corpus.py retrieve.py answer.py "$base/"
install -m 0644 sakura-*.service sakura-*.timer sakura-*.target /etc/systemd/system/
install -m 0755 sakura-ai /usr/local/bin/sakura-ai
if test -f ../../dist/search-corpus/zh.json; then
  install -m 0644 ../../dist/search-corpus/zh.json ../../dist/search-corpus/en.json "$base/seed/"
fi
systemctl daemon-reload
systemd-analyze verify sakura-search.target sakura-index.timer sakura-index.service sakura-answer.service sakura-model.service
echo "安装完成。运行 sakura-ai on 开启，运行 sakura-ai off 完全停用。"
