# Blog cá nhân

Viết bằng [Astro](https://astro.build), nội dung là Markdown, đăng trên GitHub Pages.

## Sửa ở đâu

| Muốn sửa | File |
| --- | --- |
| Tên, giới thiệu ngắn, email, GitHub | `src/site.ts` |
| Bài ghi chép | `src/content/notes/*.md` |
| Dự án | `src/content/projects/*.md` |
| Trang giới thiệu | `src/pages/about.md` |
| Màu sắc, kiểu chữ | `src/styles/global.css` |

## Chạy trên máy

```sh
npm install
npm run dev
```

Mở http://localhost:4321.

## Đăng lên GitHub Pages lần đầu

1. Tạo kho công khai, trống, tên `<username>.github.io` trên GitHub.
2. Trong kho đó: Settings, Pages, mục Source chọn **GitHub Actions**.
3. Trong thư mục này:

```sh
git init -b main
git add .
git commit -m "Trang đầu tiên"
git remote add origin https://github.com/<username>/<username>.github.io.git
git push -u origin main
```

## Đăng bài mới

Thêm file `.md`, rồi `git add .`, `git commit -m "Bài mới"`, `git push`. Trang tự cập nhật sau khi tab Actions báo xong.
