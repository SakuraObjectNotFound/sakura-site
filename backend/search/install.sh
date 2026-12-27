#!/bin/sh
# Run as root from a trusted checkout on Debian 13 x86-64.
set -eu
cd "$(dirname "$0")"
test "$(id -u)" = 0
test "$(uname -m)" = x86_64
base=/opt/sakura-search
install -d -m 0755 "$base" "$base/seed"
getent passwd sakura-search >/dev/null || useradd --system --no-create-home \
  --home-dir /var/lib/sakura-search --shell /usr/sbin/nologin sakura-search


install -m 0644 ../sakura_metrics.py corpus.py retrieve.py answer.py "$base/"
install -m 0644 sakura-index.service sakura-answer.service sakura-index.timer sakura-search.target /etc/systemd/system/
install -m 0755 sakura-ai /usr/local/bin/sakura-ai
if test -f ../../dist/search-corpus/zh.json; then
  install -m 0644 ../../dist/search-corpus/zh.json ../../dist/search-corpus/en.json "$base/seed/"
fi
systemctl daemon-reload
systemd-analyze verify sakura-search.target sakura-index.timer sakura-index.service sakura-answer.service
echo "安装完成。运行 sakura-ai on 开启，运行 sakura-ai off 完全停用。"
