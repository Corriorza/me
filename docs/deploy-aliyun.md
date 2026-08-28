# 阿里云服务器部署指南

本指南用于把构建产物部署到阿里云服务器，并绑定自定义域名 qhj.asia。

## 1. 环境准备

服务器建议使用 Ubuntu 22.04+，安装 Docker：

```bash
sudo apt update
sudo apt install -y docker.io docker-compose-plugin
sudo systemctl enable --now docker
```

## 2. DNS 解析

在域名服务商（阿里云域名控制台）为 `qhj.asia` 添加记录：

| 记录类型 | 主机记录 | 记录值 |
| --- | --- | --- |
| A | @ | 服务器公网 IP |
| A | www | 服务器公网 IP |

等待 DNS 生效（通常几分钟到几小时），用 `ping qhj.asia` 验证。

## 3. 构建并上传

在本地构建：

```bash
npm ci
npm run build
```

把 `dist/` 目录上传到服务器，例如 `/opt/corriorza-page/dist`：

```bash
scp -r dist user@服务器IP:/opt/corriorza-page/dist
```

## 4. 方式 A：Docker + Nginx（推荐）

项目根目录已自带 `Dockerfile` 和 `nginx.conf`，把整个仓库上传到服务器后：

```bash
cd /opt/corriorza-page
sudo docker build -t corriorza-page .
sudo docker run -d --name corriorza-page -p 80:80 -p 443:443 corriorza-page
```

`nginx.conf` 已包含 SPA 路由回退、gzip 与静态资源缓存。

## 5. 方式 B：直接使用 Nginx

如果不想用 Docker：

```bash
sudo apt install -y nginx
sudo cp nginx.conf /etc/nginx/conf.d/corriorza-page.conf
sudo nginx -t && sudo systemctl reload nginx
```

并把 `nginx.conf` 中的 `root` 指向 `/opt/corriorza-page/dist`。

## 6. HTTP 先上线

按上述步骤部署后，访问 `http://qhj.asia` 即可看到站点（当前阶段只要求 HTTP）。

## 7. 后续补充 HTTPS

使用 Let's Encrypt 免费证书：

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d qhj.asia -d www.qhj.asia
```

certbot 会自动改写 Nginx 配置并配置自动续期。也可以使用阿里云免费 SSL 证书，手动上传并在 Nginx 中配置。

## 8. 更新流程

每次更新内容后：

```bash
npm run build
scp -r dist user@服务器IP:/opt/corriorza-page/dist
```

若使用 Docker：替换 `dist` 后 `sudo docker restart corriorza-page` 即可（静态文件直接替换，无需重建镜像）。
