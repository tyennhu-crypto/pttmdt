# E-commerce UI Improvement

## 1. Giới thiệu

Dự án thực hiện khảo sát cấu trúc, giao diện và trải nghiệm người dùng (UX) của một website thương mại điện tử thực tế, từ đó xác định một vấn đề cụ thể ở khu vực giỏ hàng và xây dựng phiên bản giao diện cải tiến bằng HTML5 và CSS3 thuần.

Trọng tâm cải tiến là khu vực **Tóm tắt giỏ hàng (Cart Summary)** nhằm giúp khách hàng nhận biết trực quan khoảng cách đến ngưỡng miễn phí vận chuyển (Freeship) và dễ dàng chọn thêm sản phẩm giá trị nhỏ ngay tại trang giỏ hàng.

## 2. Website tham khảo

- **Tên website:** The Craft House
- **URL:** https://thecrafthouse.vn/
- **Nhóm sản phẩm kinh doanh:** Quà tặng thủ công, đồ trang trí nghệ thuật, sản phẩm lifestyle.
- **Khách hàng mục tiêu:** Người yêu thích đồ handmade, nhân viên văn phòng, sinh viên tìm kiếm quà tặng cá nhân hóa.
- **Khu vực đã khảo sát:** Trang chủ, Danh mục sản phẩm, Chi tiết sản phẩm, Tìm kiếm, Giỏ hàng.

### Tóm tắt kết quả khảo sát 5 khu vực (sau khi đối chiếu thực tế)

| Khu vực | Thành phần giao diện thực tế | Điểm thuận tiện | Vấn đề có thể phát sinh | Đề xuất cải tiến |
| :--- | :--- | :--- | :--- | :--- |
| **Trang chủ** | Header với thanh thông báo Freeship 500.000đ, menu dropdown nhiều cấp, khối Quà tặng bán chạy, nút Quick add, khối dịch vụ gói quà/in khắc, blog. | Làm nổi bật ngay dịch vụ gia tăng (gói quà, in khắc) và thông điệp thương hiệu ngay trang chủ. | Nút Quick add cho phép thêm nhanh vào giỏ nhưng dễ làm khách bỏ qua bước nhập nội dung in khắc cá nhân. | Hiển thị modal nhỏ khi bấm Quick add đối với sản phẩm hỗ trợ cá nhân hóa hoặc đổi thành nút Tùy chỉnh và Mua. |
| **Danh mục sản phẩm** | Mega menu phân cấp chi tiết (như Board Games, Bộ Cờ, Phụ kiện...). | Thể hiện rõ mức độ đa dạng của các dòng sản phẩm đồ gỗ và thủ công. | Menu nhiều cấp độ chữ dày đặc gây rối mắt trên máy tính và khó thao tác cuộn trên điện thoại. | Rút gọn menu theo bộ sưu tập và bổ sung bộ lọc theo khoảng giá, dịp tặng quà. |
| **Chi tiết sản phẩm** | Hình ảnh, giá bán (kèm giá khuyến mãi nếu có), nút thêm vào giỏ. | Giá bán và nhãn giảm giá minh bạch ngay từ lưới sản phẩm. | Ảnh chụp nền trắng khiến khách khó hình dung kích thước thực tế của các sản phẩm thủ công. | Bổ sung ảnh ngữ cảnh thực tế (có người cầm/sử dụng) và nhấn mạnh chính sách bảo hành gần nút mua. |
| **Tìm kiếm** | Biểu tượng kính lúp đặt trên thanh Header. | Vị trí quen thuộc theo thói quen người dùng. | Website có nhiều sản phẩm ngách nhỏ nên việc ẩn ô nhập liệu dưới biểu tượng kính lúp làm giảm khả năng khám phá. | Hiển thị thanh tìm kiếm mở rộng với gợi ý từ khóa và xem trước ảnh sản phẩm khi nhập. |
| **Giỏ hàng** | Biểu tượng giỏ hàng kèm bộ đếm số lượng trên Header và thông báo Freeship cho đơn trên 500.000đ ở top bar. | Thông điệp Freeship hiển thị cố định giúp khách dễ nhận biết chính sách ưu đãi. | Khi vào giỏ hàng và chưa đạt mốc 500.000đ, khách phải tự nhẩm tính số tiền còn thiếu và chưa có gợi ý mua kèm ngay tại giỏ. | Tích hợp thanh tiến trình trực quan (Progress Bar) báo số tiền còn thiếu để đạt Freeship và gợi ý mua thêm (Cross-sell) các phụ kiện giá nhỏ. |

## 3. Chức năng

- Hiển thị danh sách 4 sản phẩm mẫu trong giỏ hàng (ảnh đại diện, tên sản phẩm, đơn giá, ô nhập số lượng và nút xóa).
- Hiển thị khung Tóm tắt giỏ hàng (Cart Summary) gồm:
  - Thanh tiến trình Freeship trực quan (mô phỏng trạng thái 70% cùng thông báo số tiền cần mua thêm).
  - Bảng tóm tắt chi phí (Tạm tính, Phí giao hàng, Tổng cộng).
  - Nút hành động chính `Tiến hành thanh toán`.
  - Khu vực gợi ý mua thêm (Cross-sell) với 2 sản phẩm phụ kiện giá nhỏ (`Pin Gỗ Món Ăn VN` - 89.000đ và `Móc Khóa Da Thú Cưng` - 120.000đ) kèm nút `+ Thêm`.
- Bố cục hỗ trợ nhiều kích thước màn hình:
  - Trên máy tính: chia 2 cột (`2:1`), khung Cart Summary giữ vị trí cố định (`position: sticky`) khi người dùng cuộn danh sách sản phẩm.
  - Trên điện thoại và tablet nhỏ (`<= 768px`): tự động xếp dọc 1 cột, bỏ `sticky` và cho phép thẻ sản phẩm xuống dòng linh hoạt (`flex-wrap: wrap`).

## 4. Công nghệ

- HTML5 (cấu trúc ngữ nghĩa với `<header>`, `<main>`, `<section>`, `<aside>`)
- CSS3 (CSS Variables trong `:root`, Flexbox, Sticky Positioning, Box Shadow, Media Queries)

## 5. Cách chạy

1. Tải hoặc clone repository về máy.
2. Đảm bảo giữ nguyên cấu trúc thư mục (`index.html` nằm cùng cấp với thư mục `css/` và `images/`).
3. Mở trực tiếp file `index.html` bằng trình duyệt web (Google Chrome, Microsoft Edge hoặc Firefox).
4. Để kiểm tra giao diện di động, mở Chrome DevTools (`F12` hoặc `Ctrl + Shift + M`) và thay đổi kích thước khung hiển thị.

## 6. Cải tiến đã thực hiện

- **Vấn đề ban đầu:** Thông báo miễn phí vận chuyển trên website tham khảo chỉ đặt tĩnh trên thanh đầu trang; khi kiểm tra giỏ hàng, người mua thiếu công cụ trực quan để biết cần mua thêm bao nhiêu tiền để đạt ưu đãi và không có gợi ý sản phẩm phụ kiện ngay tại bước xem giỏ. Ngoài ra, ở bản nháp giao diện đầu tiên, khối `.cart-summary` bên phải có nền xám nhạt phẳng, chưa tách bạch rõ với danh sách sản phẩm bên trái.
- **Thay đổi đã thực hiện:**
  - Tổ chức lại giao diện giỏ hàng theo bố cục 2 cột trong `index.html` và `css/style.css`, đưa `.freeship-progress-box` lên đầu khối `.cart-summary` và đặt `.cross-sell-box` ngay bên dưới nút thanh toán.
  - Tự kiểm tra giao diện trên Chrome DevTools (màn hình `818 x 785`, tab Network xác nhận file CSS tải trạng thái `200`) và bổ sung `box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);` cùng `border: 1px solid var(--border-color);` cho `.cart-summary` để tạo chiều sâu và phân cấp thị giác rõ ràng hơn.
  - Cập nhật đường dẫn stylesheet trong `index.html` thành `css/style.css` để phù hợp với cấu trúc thư mục chuẩn của repository.

![Giao diện Tóm tắt giỏ hàng sau điều chỉnh](images/product-demo.jpg)

## 7. Hỗ trợ từ AI

- **Phần AI hỗ trợ:** Gợi ý cấu trúc bảng khảo sát 5 khu vực UX, đọc thông tin trên trang chủ website tham khảo thông qua công cụ duyệt web, đề xuất bố cục 4 phần cho khu vực Cart Summary và tạo mã nguồn khung HTML5/CSS3 ban đầu.
- **Phần tự kiểm tra, điều chỉnh và bổ sung:**
  - Đối chiếu từng nhận định của AI với website thực tế và loại bỏ các giả định chưa được kiểm chứng (như sự tồn tại của breadcrumb/bộ lọc ở trang danh mục con, vị trí đặt thông tin bảo hành cạnh nút mua, tính năng auto-suggest của thanh tìm kiếm, và giỏ hàng dạng trượt ngang).
  - Mở trang web bằng Chrome DevTools để kiểm tra hiển thị responsive và trạng thái tải tài nguyên.
  - Phát hiện và bổ sung thuộc tính tạo chiều sâu (`box-shadow`, `border`) cho `.cart-summary` trong `css/style.css`, đồng thời hiệu chỉnh đường dẫn liên kết CSS trong `index.html`.
