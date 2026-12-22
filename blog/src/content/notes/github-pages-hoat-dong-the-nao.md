---
title: GitHub Pages hoạt động thế nào
description: Vì sao có đuôi .github.io, và điều gì xảy ra sau mỗi lần push.
date: 2026-12-21
tags: [GitHub, Web]
---

GitHub Pages là dịch vụ cho đặt trang web tĩnh miễn phí. Trang tĩnh nghĩa là chỉ có HTML, CSS, JavaScript và ảnh, không có máy chủ chạy mã của riêng mình.

## Địa chỉ trang đến từ tên kho

| Tên kho | Địa chỉ |
| --- | --- |
| `username.github.io` | `https://username.github.io/` |
| `blog` | `https://username.github.io/blog/` |

Mỗi tài khoản có một trang kiểu đầu tiên, còn kiểu thứ hai thì mỗi kho có một trang.

## Sau mỗi lần push

1. GitHub Actions đọc file `.github/workflows/deploy.yml`.
2. Astro đổi các file Markdown thành HTML trong thư mục `dist`.
3. GitHub Pages đưa thư mục đó lên mạng.

## Dùng tên miền riêng

Có thể mua một tên miền rồi trỏ về GitHub Pages trong **Settings, Pages, Custom domain**. Trang vẫn chạy ở GitHub, chỉ địa chỉ thay đổi.
