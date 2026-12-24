"""把原始素材预处理为站点用的 WebP 资源。

用法（在仓库根目录）：
    python scripts/prepare-images.py [素材根目录]

素材根目录默认 E:/Study-Resource，结构：
  科研/代码部分/pictures/{production,consumption}
  QHJ/页面概览
  WeApp/抽奖小程序页面概览
  A课程内容/ERP企业资源计划/沙盘建模/记录图片

处理规则：
- 科研图表：缩到 1680px 宽，保留原始比例；
- 手机截图：打码第三方品牌 -> 裁掉顶部状态栏 -> 输出 480 / 960 两档；
- ERP 沙盘：桌面截图等比缩放；现场照片裁掉底部含组员姓名的记录表；
- 输出到 src/assets/projects/{hydrogen,qhj,lottery,erp}/。
"""
import os
import sys
from PIL import Image

ROOT = sys.argv[1] if len(sys.argv) > 1 else "E:/Study-Resource"
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src", "assets", "projects")

PIC = os.path.join(ROOT, "科研", "代码部分", "pictures")
QHJ = os.path.join(ROOT, "QHJ", "页面概览")
WX = os.path.join(ROOT, "WeApp", "抽奖小程序页面概览")
ERP = os.path.join(ROOT, "A课程内容", "ERP企业资源计划", "沙盘建模", "记录图片")

STATUS_BAR_H = 150
MOSAIC_BLOCK = 16

# 抽奖小程序截图的品牌打码区域（原图 1224x2776 像素坐标，x1,y1,x2,y2）
LOTTERY_MASKS = {
    "抽奖转盘": [
        (495, 185, 725, 295),    # 顶部导航品牌名
        (315, 355, 965, 495),    # 横幅 logo 与品牌名
        (435, 530, 785, 660),    # 横幅下方大标题
    ],
    "店铺后台": [
        (155, 395, 445, 505),    # 店铺名
    ],
    "推广功能": [
        (155, 395, 445, 505),    # 店铺名
    ],
    "管理后台": [
        (70, 1060, 320, 1150),   # 店铺 1 名称
        (915, 1060, 1090, 1245), # 店铺 1 logo
        (70, 1340, 310, 1450),   # 店铺 2 名称
        (910, 1380, 1095, 1570), # 店铺 2 logo
    ],
}


def save_webp(im, path, width, quality):
    w, h = im.size
    height = round(h * width / w)
    resized = im.resize((width, height), Image.LANCZOS)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    resized.save(path, "WEBP", quality=quality, method=6)
    return width, height


def mosaic(im, box):
    x1, y1, x2, y2 = box
    region = im.crop(box)
    w, h = region.size
    small = region.resize((max(1, w // MOSAIC_BLOCK), max(1, h // MOSAIC_BLOCK)), Image.BILINEAR)
    im.paste(small.resize((w, h), Image.NEAREST), (x1, y1))


def process_hydrogen():
    files = {
        "change-points": (os.path.join(PIC, "production", "变点结果.png"), 1680, 82),
        "regime-weights": (os.path.join(PIC, "production", "权重分布图.png"), 1680, 82),
        "production-fit": (os.path.join(PIC, "production", "完整样本期可视化.png"), 1680, 82),
        "production-test": (os.path.join(PIC, "production", "测试集完整对比.png"), 1680, 82),
        "consumption-fit": (os.path.join(PIC, "consumption", "完整样本期可视化.png"), 1680, 82),
    }
    for name, (src, width, quality) in files.items():
        im = Image.open(src).convert("RGB")
        out = os.path.join(OUT, "hydrogen", f"{name}.webp")
        w, h = save_webp(im, out, width, quality)
        print("hydrogen/", name, f"{w}x{h}", f"{os.path.getsize(out) // 1024}KB")


def process_phone(src, dst_stem, masks=None):
    im = Image.open(src).convert("RGB")
    for box in masks or []:
        mosaic(im, box)
    im = im.crop((0, STATUS_BAR_H, im.width, im.height))
    for width in (480, 960):
        out = f"{dst_stem}-{width}.webp"
        w, h = save_webp(im, out, width, 78)
        if width == 960:
            print(os.path.basename(dst_stem), f"{w}x{h}", f"{os.path.getsize(out) // 1024}KB")


def process_qhj():
    files = {
        "feed": "内容首页",
        "books": "图书交易页",
        "event": "活动详情页",
        "ambassador": "大使申请",
        "map": "校内地图",
        "profile": "个人主页",
    }
    for key, src_name in files.items():
        process_phone(
            os.path.join(QHJ, f"{src_name}.jpg"),
            os.path.join(OUT, "qhj", key),
        )


def process_lottery():
    files = {
        "wheel": "抽奖转盘",
        "store-admin": "店铺后台",
        "promo": "推广功能",
        "admin": "管理后台",
    }
    for key, src_name in files.items():
        process_phone(
            os.path.join(WX, f"{src_name}.jpg"),
            os.path.join(OUT, "lottery", key),
            masks=LOTTERY_MASKS.get(src_name),
        )


def process_erp():
    # 现场照片裁掉底部的经营过程记录表，避免公开组员姓名
    files = {
        "board": (os.path.join(ERP, "模拟沙盘.jpg"), 1400, 80, (0, 0, 3072, 2960)),
        "history": (os.path.join(ERP, "历史现金流.png"), 1600, 82, (0, 0, 2547, 690)),
        "trend": (os.path.join(ERP, "现金流趋势.png"), 1600, 82, None),
        "sensitivity": (os.path.join(ERP, "敏感性分析.png"), 1600, 82, None),
    }
    for name, (src, width, quality, box) in files.items():
        im = Image.open(src).convert("RGB")
        if box:
            im = im.crop(box)
        out = os.path.join(OUT, "erp", f"{name}.webp")
        w, h = save_webp(im, out, width, quality)
        print("erp/", name, f"{w}x{h}", f"{os.path.getsize(out) // 1024}KB")


if __name__ == "__main__":
    process_hydrogen()
    process_qhj()
    process_lottery()
    process_erp()
