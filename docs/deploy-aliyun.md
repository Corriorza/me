# 阿里云服务器部署指南

本指南用于把站点部署到阿里云服务器，并绑定自定义域名 qhj.asia。

> **当前线上状态（2026-12-24）**：实际采用下文的 **方式 B（宿主机 Nginx）** 部署，并已用 `certbot --nginx` 启用 HTTPS；`qhj.asia` 与 `www.qhj.asia` 解析、80/443 安全组均已配置并验证通过。线上环境细节与更新流程见仓库根目录 [`部署上线说明.md`](../部署上线说明.md)。

站点是 SPA（History 路由），服务器需要把未知路径回退到 `index.html`；仓库自带的 `nginx.conf` 已经配好 `try_files` 回退、gzip 与 `/assets/` 缓存。

## 1. 环境准备

服务器建议使用 Ubuntu 22.04+。

方式 A（Docker，推荐）：

```bash
sudo apt update
sudo apt install -y docker.io
sudo systemctl enable --now docker
```

方式 B（直接用宿主机 Nginx）：

```bash
sudo apt update
sudo apt install -y nginx
```

## 2. DNS 解析

在域名服务商（阿里云域名控制台）为 `qhj.asia` 添加记录：

| 记录类型 | 主机记录 | 记录值 |
| --- | --- | --- |
| A | @ | 服务器公网 IP |
| A | www | 服务器公网 IP |

等待 DNS 生效（通常几分钟到几小时），用 `ping qhj.asia` 验证。

## 3. 准备代码

**方式 A（Docker）** 不需要在本地构建，把整个仓库放到服务器即可（不要带 `node_modules` / `dist`，仓库根目录的 `.dockerignore` 也会在构建时排除它们）：

```bash
# 二选一
sudo git clone <仓库地址> /opt/corriorza-page
sudo rsync -av --exclude node_modules --exclude dist ./ user@服务器IP:/opt/corriorza-page/
```

**方式 B（宿主机 Nginx）** 在本地构建后只上传 `dist/`：

```bash
npm ci
npm run build
scp -r dist user@服务器IP:/opt/corriorza-page/dist
```

## 4. 方式 A：Docker + Nginx（推荐）

```bash
cd /opt/corriorza-page
sudo docker build -t corriorza-page .
sudo docker run -d --name corriorza-page --restart unless-stopped -p 80:80 corriorza-page
```

说明：

- 镜像内的 Nginx 已包含 SPA 回退、gzip 与静态资源缓存。
- 仓库里的 `nginx.conf` **只监听 80（HTTP）**，所以这里只映射 `-p 80:80`。需要 HTTPS 请见第 7 节，不要在不配置监听的情况下映射 443。

## 5. 方式 B：使用宿主机 Nginx

```bash
sudo cp /opt/corriorza-page/nginx.conf /etc/nginx/conf.d/corriorza-page.conf
```

把配置里的 `root` 从容器路径改为宿主机上的 dist 路径：

```nginx
root /opt/corriorza-page/dist;
```

检查并重载：

```bash
sudo nginx -t && sudo systemctl reload nginx
```

## 6. 验证 HTTP

部署后访问 `http://qhj.asia` 就能看到站点；进一步启用 HTTPS 见第 7 节（当前线上已完成）。

## 7. 后续补充 HTTPS

### 方式 B（宿主机 Nginx）

`certbot --nginx` 可以直接改写宿主机 Nginx 配置：

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d qhj.asia -d www.qhj.asia
```

certbot 会自动配置证书与自动续期。也可以改用阿里云免费 SSL 证书手动配置。

### 方式 A（Docker）

certbot 跑在宿主机上，**改不到容器内的 `nginx.conf`**，所以不能直接对容器用 `certbot --nginx`。两种可行做法：

1. **（推荐）在宿主机做 TLS 终止**：宿主机装 Nginx 或 Caddy，配置 HTTPS 后反向代理到容器的 80 端口；容器继续只提供 HTTP。
2. **在容器内配置 443**：给 `nginx.conf` 增加 `listen 443 ssl;` 的 server 块，并把证书目录挂载进容器，例如：
   ```bash
   sudo docker run -d --name corriorza-page --restart unless-stopped \
     -p 80:80 -p 443:443 \
     -v /etc/letsencrypt:/etc/letsencrypt:ro \
     corriorza-page
   ```
   证书更新后需要 `sudo docker exec corriorza-page nginx -s reload`。

## 8. 更新流程

### 方式 A（Docker）

`dist` 是构建时打进镜像的，**替换宿主机文件再 restart 不会生效**，必须重新构建镜像并重建容器：

```bash
cd /opt/corriorza-page
git pull          # 或重新 rsync 上传
sudo docker build -t corriorza-page .
sudo docker rm -f corriorza-page
sudo docker run -d --name corriorza-page --restart unless-stopped -p 80:80 corriorza-page
```

### 方式 B（宿主机 Nginx）

```bash
npm run build
scp -r dist user@服务器IP:/opt/corriorza-page/dist
# 纯静态文件覆盖即可，无需 reload；保险起见可执行 sudo systemctl reload nginx
```

## 9. 常见问题

- **刷新子路由 404**：确认 Nginx 使用了 `try_files $uri $uri/ /index.html;`（仓库 `nginx.conf` 已含）。
- **静态资源 404**：如果部署在子路径，需要在 `vite.config.js` 里设置 `base`。
- **容器起不来或页面异常**：`sudo docker logs corriorza-page` 查看日志。
