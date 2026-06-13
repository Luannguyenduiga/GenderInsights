# Gender Insights
## Hiểu Biết - Đối Thoại - Kết Nối

**Gender Insights** là một dự án xã hội và nền tảng web nhằm nâng cao nhận thức về giáo dục giới tính, sức khỏe sinh sản và các vấn đề tuổi vị thành niên. Nền tảng tạo ra một không gian an toàn để chia sẻ, thấu cảm và chữa lành, nổi bật với các chiến dịch và cuộc thi viết như **"Mưa trong Nắng"**.

## 🚀 Công Nghệ Sử Dụng (Tech Stack)

Hệ thống backend được xây dựng nhằm đảm bảo hiệu suất và tốc độ, hướng tới khả năng phục vụ hàng ngàn người dùng truy cập đồng thời (CCU):
- **Core:** Node.js
- **Framework:** Fastify
- **Database:** PostgreSQL
- **Template Engine:** EJS
- **Nội dung:** Quản lý bài viết và ấn phẩm bằng Markdown (MD)

## 📁 Cấu Trúc Thư Mục Chính

- `src/`: Chứa mã nguồn ứng dụng web (Controllers, Services, Config,...).
- `src/content/series/`: Nơi lưu trữ nội dung các bài viết, truyện ngắn dự thi dưới định dạng Markdown (ví dụ: chuỗi bài viết *Mưa Trong Nắng*).
- `analyst/`: Nơi lưu trữ các tài liệu phân tích hệ thống, báo cáo tối ưu hóa hiệu suất (Performance Analysis) và hướng dẫn triển khai.

## 🛠 Cài Đặt & Chạy Dự Án

### Yêu cầu hệ thống:
- Node.js (Khuyến nghị bản LTS mới nhất)
- PostgreSQL

### Các bước cài đặt:
1. **Clone dự án (nếu bạn chưa có mã nguồn):**
   ```bash
   git clone <link-repo-cua-ban>
   cd GI
   ```
2. **Cài đặt thư viện:**
   ```bash
   npm install
   ```
3. **Cấu hình môi trường:**
   Tạo file `.env` và cung cấp các thông số kết nối Database/Môi trường cần thiết.
4. **Khởi chạy môi trường Dev:**
   ```bash
   npm run dev
   ```

## 🎯 Thông Tin Về Hiệu Suất & Tối Ưu (Dành Cho Developer)

Hệ thống hiện đang trong giai đoạn tối ưu hóa chuyên sâu dựa trên các báo cáo tại thư mục `analyst/`. Mục tiêu là mở rộng khả năng chịu tải từ khoảng 100 CCU lên **2.000+ CCU**. Các kỹ sư tham gia phát triển vui lòng đọc kĩ file `analyst/00_START_HERE.md` để nắm được:
- Cấu hình lại Database Pool.
- Khắc phục N+1 Query trong các API tương tác (như `getComments`).
- Chiến lược Caching và tối ưu hóa render EJS.
- Kế hoạch Scale-out lên nhiều instance.

## 🤝 Đóng Góp

Chúng tôi hoan nghênh mọi đóng góp nhằm cải thiện nền tảng kỹ thuật cũng như lan tỏa các thông điệp ý nghĩa của dự án. Vui lòng tạo *Pull Request* hoặc mở *Issue* nếu bạn tìm thấy lỗi hoặc có ý tưởng mới.

---
*“Tuổi trẻ vẫn là một cánh đồng ngợp nắng. Nhưng cánh đồng ấy sẽ khô cằn nếu ta không cho phép mưa rơi.”*