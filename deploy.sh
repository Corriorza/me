#!/usr/bin/env bash
#
# 一条命令完成「本地构建 → 上传 dist 到阿里云服务器」（宿主机 Nginx 方式）
#
# 用法：
#   ./deploy.sh <user@host> [远端目录]
#   DEPLOY_REMOTE=root@1.2.3.4 ./deploy.sh
#
# 示例：
#   ./deploy.sh root@1.2.3.4
#   ./deploy.sh root@1.2.3.4 /opt/corriorza-page/dist
#
# 注意：Windows 请在 Git Bash 中执行（Windows 下可写 `bash deploy.sh`）。
#       脚本会先清空远端目录再上传，远端目录默认 /opt/corriorza-page/dist。

set -euo pipefail

REMOTE="${1:-${DEPLOY_REMOTE:-}}"
REMOTE_DIR="${2:-/opt/corriorza-page/dist}"

if [ -z "${REMOTE}" ]; then
  echo "用法: $0 <user@host> [远端目录]" >&2
  echo "示例: $0 root@1.2.3.4" >&2
  exit 1
fi

# 安全校验：不允许空目录或根目录，避免误删远端文件
if [ -z "${REMOTE_DIR}" ] || [ "${REMOTE_DIR}" = "/" ]; then
  echo "远端目录不合法: '${REMOTE_DIR}'" >&2
  exit 1
fi

for cmd in npm ssh scp; do
  if ! command -v "${cmd}" >/dev/null 2>&1; then
    echo "缺少命令: ${cmd}" >&2
    exit 1
  fi
done

echo "==> [1/3] 安装依赖（强制包含 devDependencies）"
npm ci --include=dev

echo "==> [2/3] 构建"
npm run build

if [ ! -d dist ]; then
  echo "构建失败：未生成 dist/ 目录" >&2
  exit 1
fi

echo "==> [3/3] 上传到 ${REMOTE}:${REMOTE_DIR}"
ssh "${REMOTE}" "mkdir -p '${REMOTE_DIR}' && find '${REMOTE_DIR}' -mindepth 1 -delete"
scp -r dist/* "${REMOTE}:${REMOTE_DIR}/"

echo "==> 部署完成：http://${REMOTE#*@}/"
