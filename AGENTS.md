# Quy tắc làm việc của nhóm

1. **Không sửa file trên nhánh `main`.** Nếu đang ở `main`, hãy tạo nhánh mới (ví dụ `feature/<tên>`, `fix/<tên>`) trước khi thay đổi bất kỳ file nào. Không commit hay push trực tiếp lên `main`.
2. **Đọc trước, sửa sau.** Xem code và quy ước hiện có (cấu trúc thư mục, cách đặt tên, style) rồi mới sửa. Thay đổi phải nhất quán với phần code xung quanh.
3. **Làm nhỏ, đúng phạm vi.** Chỉ sửa những gì yêu cầu nêu ra. Không refactor, đổi tên hay thêm dependency ngoài phạm vi khi chưa hỏi. Giữ app chạy thuần trên trình duyệt: lưu dữ liệu bằng `localStorage`, dùng emoji/màu sắc thay ảnh, không thêm bước build hay server.
4. **Hỏi trước khi hành động rủi ro.** Xin xác nhận trước khi xóa file, ghi đè nội dung, chạy lệnh phá hủy (`reset --hard`, `clean`, `push --force`...) hoặc cài thêm package. Không đưa secret, khóa API hay file `.env` vào repo.
5. **Kiểm tra trước khi báo xong.** Mở `index.html` trực tiếp trên trình duyệt, thử luồng vừa sửa và đảm bảo không có lỗi trong console. Báo cáo rõ đã sửa gì và đã kiểm tra thế nào.
