# Lab 04 — CSS cơ bản

## Thông tin sinh viên

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Lê Võ Thiện Nhân |
| Mã số sinh viên | 87221020148 |
| Lớp học phần | — |
| GitHub | [github.com/LVTNZ98](https://github.com/LVTNZ98) |
| GitHub Pages | [Mở portfolio Lab CSS](https://lvtnz98.github.io/ecommerce/CSS-CoBan/) (sau khi deploy thành công) |


## Mục tiêu Lab 04

Lab 04 giúp em thực hành cách CSS định dạng cấu trúc HTML và cải thiện giao diện website. Qua các bài tập, em tìm hiểu ba cách áp dụng CSS, cách chọn phần tử, cascade và specificity, Box Model, màu và hình nền, cùng cách trình bày font chữ và đoạn văn. Những kỹ năng này có thể dùng để tạo bố cục nhất quán, dễ đọc và dễ sử dụng cho các thành phần của cửa hàng trực tuyến.

## Cấu trúc thư mục

```text
CSS-CoBan/
├── index.html                 # Portfolio và trang điều hướng Lab 04
├── README.md                  # Tài liệu Lab CSS cơ bản
├── css/
│   ├── lab.css                # Kiểu trình bày dùng chung cho các bài
│   └── sprite.svg             # Sprite minh họa Exercise 4.10
├── css1/                      # Tài nguyên/hình ảnh dùng chung có sẵn
├── css2/                      # Tài nguyên/hình ảnh dùng chung có sẵn
├── Excercise 4.1/
├── Excercise 4.2/
├── Excercise 4.3/
│   ├── index.html
│   └── styles.css             # Ví dụ external stylesheet
├── Excercise 4.4/ ... Excercise 4.13/
```

Mỗi thư mục `Excercise 4.x` có trang `index.html` thực hành riêng. Các ví dụ dùng CSS chung từ `css/lab.css` khi phù hợp; Exercise 4.3 có thêm stylesheet riêng để minh họa việc liên kết CSS ngoài. Tài nguyên hình ảnh ban đầu trong `css1/` và `css2/` được giữ nguyên.

## Nội dung các nhóm Exercise

| Nhóm | Nội dung |
| --- | --- |
| [Exercise 4.1–4.3](Excercise%204.1/index.html) | Inline styles; embedded style sheets và cascade; external style sheets. |
| [Exercise 4.4–4.7](Excercise%204.4/index.html) | Element, class, ID, attribute, pseudo-class, danh sách và contextual selectors. |
| [Exercise 4.8–4.10](Excercise%204.8/index.html) | Cascade và specificity; border, margin, padding, reset; background, background-position và sprite. |
| [Exercise 4.11–4.13](Excercise%204.11/index.html) | Cỡ chữ px/rem/em; font và @font-face; căn chỉnh và định dạng đoạn văn. |

## Hướng dẫn truy cập

1. Mở [index.html](index.html) để xem portfolio và danh sách liên kết.
2. Chọn liên kết Exercise trên trang chủ để mở trực tiếp bài tương ứng.
3. Hoặc mở `Excercise 4.x/index.html` trong thư mục của bài muốn xem.

## Xuất bản GitHub Pages

- **Địa chỉ dự kiến:** [https://lvtnz98.github.io/ecommerce/CSS-CoBan/](https://lvtnz98.github.io/ecommerce/CSS-CoBan/).
- Workflow [publish-css-coban.yml](../.github/workflows/publish-css-coban.yml) chỉ được kích hoạt khi có thay đổi trong `CSS-CoBan/` hoặc chính workflow trên nhánh `main`; có thể chạy thủ công bằng `workflow_dispatch`.
- Quy trình chỉ sao chép nội dung `CSS-CoBan/` vào đường dẫn `/CSS-CoBan/` của artifact. Thư mục `UI Improvement/` và các tài liệu ở thư mục gốc không được xuất bản.
- Lần đầu sử dụng, vào **Settings → Pages → Build and deployment**, chọn **GitHub Actions**. Sau đó đẩy thay đổi lên `main` hoặc chạy workflow thủ công trong thẻ **Actions**. Địa chỉ Pages sẽ hoạt động sau khi workflow deploy thành công.
- Khi cần xuất bản thêm thư mục trên cùng GitHub Pages site, cần bổ sung thư mục đó vào bước staging để artifact chứa tất cả dự án đang xuất bản (ví dụ `_site/TenThuMuc/`). GitHub Pages chỉ có một deployment hiện hành cho mỗi repository; workflow deploy artifact khác sẽ thay thế deployment trước, không tạo site độc lập song song.

