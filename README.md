# Trang cá nhân

Trang chính là HTML thuần. Tab Blog viết bằng Markdown, dùng [Astro](https://astro.build) để đổi thành HTML. Đăng trên GitHub Pages.

## Sửa ở đâu

| Muốn sửa                                        | File                       |
| ------------------------------------------------- | -------------------------- |
| Trang chính: giới thiệu, dự án, kinh nghiệm | `public/index.html`      |
| Màu sắc, kiểu chữ (cả trang chính và blog) | `public/style.css`       |
| Ảnh đại diện                                  | `public/avatar.jpg`      |
| Icon nút sáng tối                              | `public/icons/moon.svg`, `sun.svg` |
| Bài blog                                         | `src/content/notes/*.md` |
| Tên hiện trên blog                             | `src/site.ts`            |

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
