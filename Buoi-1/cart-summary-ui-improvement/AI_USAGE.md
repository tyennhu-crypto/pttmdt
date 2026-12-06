# AI Usage Log

## 1. Công cụ AI

- **Tên công cụ:** Công cụ AI hỗ trợ phân tích văn bản/duyệt web (Browsing tool) và sinh mã giao diện HTML5/CSS3; cùng trợ lý lập trình AI trong IDE để rà soát cấu trúc repository và tài liệu nộp bài.

## 2. Mục đích sử dụng

- Hỗ trợ lập khung phân tích 5 khu vực UX của website thương mại điện tử tham khảo (`https://thecrafthouse.vn/`).
- Đề xuất phương án bố cục, thành phần HTML5, cách tổ chức CSS3 và điểm cần kiểm tra tính khả dụng cho khu vực Tóm tắt giỏ hàng (Cart Summary).
- Khởi tạo mã nguồn giao diện mẫu bằng HTML5 và CSS3 tách file riêng.
- Giải thích vai trò các thuộc tính CSS được điều chỉnh trong quá trình kiểm tra thực tế.

## 3. Prompt đã sử dụng

### Prompt 1 — Phân tích website tham khảo

```text
Bạn là chuyên gia phân tích nghiệp vụ và thiết kế trải nghiệm người dùng cho website thương mại điện tử.
Tôi đang khảo sát website https://thecrafthouse.vn/
Hãy lập bảng phân tích 5 khu vực:
1. Trang chủ.
2. Danh mục sản phẩm.
3. Chi tiết sản phẩm.
4. Tìm kiếm.
5. Giỏ hàng.
Với mỗi khu vực, hãy nêu:
- Mục đích chức năng.
- Thành phần giao diện.
- Điểm thuận tiện đối với khách hàng.
- Một vấn đề có thể phát sinh.
- Một đề xuất cải tiến.
Không khẳng định những tính năng chưa được kiểm chứng. Phân biệt rõ nhận xét dựa trên quan sát và đề xuất của AI.
```

### Prompt 2 — Đề xuất phương án cải tiến giao diện (Phương án 2)

```text
Tôi đang thực hiện bài tập phát triển giao diện website thương mại điện tử bằng HTML5 và CSS3.
Tôi muốn cải tiến khu vực: Phần tóm tắt giỏ hàng (Cart Summary). Giỏ hàng hiện tại có thông báo "Freeship cho đơn > 500k", nhưng khi khách chưa đạt mức này, họ không biết chính xác mình cần mua thêm bao nhiêu tiền nữa, dễ gây nản lòng và rớt phễu. Thiết kế giao diện tóm tắt giỏ hàng (Cart summary) có tích hợp Thanh tiến trình trực quan (Progress Bar) hiển thị mức độ đạt Freeship, đồng thời code một mục nhỏ "Gợi ý mua thêm" (Cross-sell) với các sản phẩm giá rẻ như móc khóa, pin gỗ ngay bên dưới.
Đối tượng sử dụng: khách hàng mua sắm trực tuyến tại Việt Nam.
Hãy đề xuất:
1. Bố cục giao diện.
2. Các thành phần HTML cần sử dụng.
3. Cách tổ chức CSS.
4. Cách hiển thị trên máy tính và điện thoại.
5. Những điểm cần kiểm tra về khả năng sử dụng.
Trước tiên, hãy giải thích phương án thiết kế.
Chưa tạo toàn bộ mã nguồn cho đến khi tôi yêu cầu.
```

### Prompt 3 — Tạo mã nguồn HTML5/CSS3 (theo yêu cầu Bước 5.3 của đề bài)

```text
Dựa trên phương án đã thống nhất, hãy tạo một trang giao diện thương mại điện tử bằng HTML5 và CSS3.
Yêu cầu:
- Giao diện có tiêu đề và khu vực sản phẩm.
- Có tối thiểu 4 sản phẩm mẫu.
- Mỗi sản phẩm có hình ảnh, tên, giá và nút thao tác.
- Bố cục phù hợp với màn hình máy tính và điện thoại.
- Mã HTML có cấu trúc rõ ràng.
- CSS được tách thành file riêng.
- Không sử dụng backend hoặc cơ sở dữ liệu.
- Không đưa thư viện hoặc thành phần không cần thiết vào dự án.
Giải thích cách chạy trang web và những phần tôi cần kiểm tra.
```

## 4. Kết quả AI đề xuất

- **Ở nhiệm vụ khảo sát (Prompt 1):** AI tạo bảng đánh giá 5 khu vực theo 5 tiêu chí và sử dụng công cụ duyệt web để đọc nội dung trang chủ `https://thecrafthouse.vn/` (trích xuất được thông điệp Freeship đơn trên 500.000đ, bảo hành 12 tháng, menu phân cấp, nút Quick add và khối dịch vụ gói quà/in khắc).
- **Ở bước thiết kế phương án (Prompt 2):** AI đề xuất chia khu vực Cart Summary thành 4 khối dọc theo thứ tự ưu tiên: (1) Thanh tiến trình Freeship, (2) Tóm tắt chi phí, (3) Nút hành động thanh toán, (4) Khu vực gợi ý mua thêm (Cross-sell); kết hợp `position: sticky` trên Desktop và xếp dọc trên Mobile.
- **Ở bước tạo mã nguồn (Prompt 3):** AI sinh mã nguồn cho `index.html` (4 sản phẩm mẫu ở cột trái, khung Cart Summary ở cột phải với thanh tiến trình đặt ở mức 70% và 2 sản phẩm Cross-sell) và tách riêng phần định kiểu sang file CSS.

## 5. Kiểm tra và điều chỉnh

1. **Loại bỏ thông tin chưa kiểm chứng từ bản nháp khảo sát của AI:**
   - Gạch bỏ nhận định về sự tồn tại của Breadcrumb, bộ lọc (Filter) và sắp xếp (Sort by) ở trang danh mục con do chưa truy cập sâu vào trang danh mục để xác minh.
   - Gạch bỏ nhận định về vị trí thông báo bảo hành/Freeship ngay sát nút mua tại trang chi tiết sản phẩm do chưa mở trang chi tiết thực tế.
   - Gạch bỏ nhận định về tính năng gợi ý tự động (Auto-suggest) và khả năng xử lý tiếng Việt không dấu của ô tìm kiếm do chưa thực hiện gõ thử.
   - Gạch bỏ khẳng định giỏ hàng sử dụng dạng trượt ngang (Slide-out drawer) do chưa bấm thêm sản phẩm vào giỏ để kiểm chứng.
   - Bổ sung các quan sát thực tế về Mega menu nhiều cấp chữ dày đặc, việc thiếu ảnh ngữ cảnh kích thước sản phẩm và việc ẩn ô tìm kiếm sau biểu tượng kính lúp.
2. **Kiểm tra giao diện trên Google Chrome DevTools:**
   - Mở `index.html` trên trình duyệt Chrome, bật chế độ Responsive ở kích thước `818 x 785` và kiểm tra tab Network để xác nhận file CSS được nạp thành công (`Status 200`).
3. **Tự điều chỉnh mã nguồn giao diện:**
   - Phát hiện khối `.cart-summary` ban đầu có nền xám nhạt phẳng, chưa tạo sự tách biệt rõ ràng với danh sách sản phẩm bên cạnh, nên đã tự bổ sung `box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);` và `border: 1px solid var(--border-color);` trong `css/style.css`.
   - Điều chỉnh thẻ `<link rel="stylesheet" href="css/style.css">` trong `index.html` (thay cho `href="style.css"`) để khớp với cấu trúc thư mục chuẩn đưa lên GitHub.

## 6. Phần tôi hiểu và có thể giải thích

- **Cấu trúc ngữ nghĩa trong `index.html`:**
  - `<header class="page-header">`: phần tiêu đề đầu trang `Giỏ hàng của bạn`.
  - `<main class="cart-container">`: vùng chứa chính bố trí 2 cột cạnh nhau trên màn hình lớn.
  - `<section class="cart-items-section">`: cột trái chứa 4 khối `.cart-item` (ảnh sản phẩm, `.item-details`, `.item-actions` gồm ô nhập số lượng và nút xóa).
  - `<aside class="cart-summary">`: cột phải chứa `.freeship-progress-box` (`.progress-bar-bg` bọc `.progress-bar-fill` với `width: 70%`), danh sách chi phí `.summary-totals`, nút `.btn-checkout` và khối gợi ý `.cross-sell-box`.
- **Các quy tắc CSS quan trọng trong `css/style.css`:**
  - `:root`: khai báo các biến màu dùng chung (`--primary-color`, `--success-color`, `--border-color`, `--bg-light`, `--text-main`, `--text-muted`) giúp đồng bộ giao diện và dễ chỉnh sửa.
  - `.cart-container`: dùng `display: flex`, `gap: 30px`, `max-width: 1200px` và `align-items: flex-start` để cột trái (`.cart-items-section` với `flex: 2`) và cột phải (`.cart-summary` với `flex: 1`) chia tỷ lệ 2:1 và giữ thuộc tính sticky hoạt động đúng.
  - `.cart-summary`: dùng `position: sticky; top: 20px;` để khung tóm tắt luôn theo sát khi người dùng cuộn danh sách sản phẩm dài; kết hợp `box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);` (tạo chiều sâu nổi) và `border: 1px solid var(--border-color);` (tạo đường biên rõ nét).
  - `@media (max-width: 768px)`: chuyển `.cart-container` sang `flex-direction: column` để đẩy khung tóm tắt xuống dưới danh sách sản phẩm, đặt `.cart-summary` về `position: static` và thêm `flex-wrap: wrap` cho `.cart-item` trên màn hình điện thoại.
