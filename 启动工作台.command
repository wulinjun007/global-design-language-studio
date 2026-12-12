#!/bin/zsh
set -e

WORKBENCH_DIR="${0:A:h}"
cd "$WORKBENCH_DIR"

python3 -m http.server 4173 --bind 127.0.0.1 &
WORKBENCH_SERVER_PID=$!
trap 'kill "$WORKBENCH_SERVER_PID" 2>/dev/null || true' EXIT INT TERM

sleep 1
open "http://127.0.0.1:4173/"
echo "形序 · 设计语言工作台已打开： http://127.0.0.1:4173/"
echo "关闭这个终端窗口即可停止本地服务。"
wait "$WORKBENCH_SERVER_PID"
