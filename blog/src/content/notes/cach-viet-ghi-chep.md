---
title: Cách viết một ghi chép mới
description: Tạo file .md, điền phần đầu, viết nội dung. Kèm mẫu các cú pháp Markdown hay dùng.
date: 2026-12-22
tags: [Markdown, Hướng dẫn]
---

Mỗi bài là một file `.md` trong thư mục `src/content/notes`. Tên file trở thành đường dẫn: `hoc-python.md` sẽ nằm ở `/notes/hoc-python/`.

## Phần đầu file

Dán đoạn này lên đầu file mới rồi sửa lại:

```yaml
---
title: Tên bài
description: Một câu tóm tắt bài viết.
date: 2026-12-22
tags: [Python, Học máy]
draft: true
---
```

Bài có `draft: true` chỉ hiện khi chạy trên máy bạn. Viết xong thì xoá dòng đó để đăng. Lưu ý: nếu kho mã nguồn để công khai, người khác vẫn đọc được bản nháp trên GitHub.

## Chữ, danh sách, liên kết

Chữ **đậm**, chữ *nghiêng*, `mã ngắn` và [một liên kết](https://www.markdownguide.org/cheat-sheet/).

- [x] Việc đã xong
- [ ] Việc chưa xong

> Trích dẫn hoặc điều cần nhớ.

## Đoạn mã

Ghi tên ngôn ngữ sau ba dấu huyền để được tô màu:

```python
def fib(n: int) -> int:
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
```

## Công thức toán

Viết `$...$` để chèn công thức trong dòng, ví dụ $e^{i\pi} + 1 = 0$. Viết `$$...$$` cho công thức đứng riêng:

$$
\nabla_\theta J(\theta) = \frac{1}{m} \sum_{i=1}^{m} \left( h_\theta(x_i) - y_i \right) x_i
$$

## Bảng

| Cấu trúc | Tìm kiếm | Chèn |
| --- | --- | --- |
| Mảng đã sắp xếp | $O(\log n)$ | $O(n)$ |
| Bảng băm (trung bình) | $O(1)$ | $O(1)$ |

## Hình ảnh

Đặt ảnh cạnh file `.md`, rồi chèn bằng đường dẫn tương đối:

```md
![Mô tả ảnh](./ten-anh.png)
```
