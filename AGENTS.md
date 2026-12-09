# Quy tắc làm việc của nhóm

1. **Không sửa file trực tiếp trên `main`.** Luôn tạo nhánh mới (`feature/<tên>`) trước khi làm việc. Người tạo PR và người merge PR phải khác nhau.
2. **Đọc kỹ trước khi sửa.** Xem cấu trúc code hiện có và đối chiếu với điều kiện hoàn thành của Issue. Chỉ làm 1 task tại một thời điểm, làm xong thì dừng lại, không tự ý làm sang task khác.
3. **Làm đúng phạm vi & đúng công nghệ.** Không tự ý thêm tính năng ngoài yêu cầu. Chỉ dùng **HTML, CSS, JavaScript thuần** (không dùng React, Vite, Node.js hay server), lưu dữ liệu bằng `localStorage`, dùng emoji/màu sắc thay cho hình ảnh.
4. **Hỏi trước khi thao tác rủi ro.** Xác nhận kỹ các lệnh Git/hệ thống mà OpenCode đề xuất trước khi bấm cho phép. Không đưa file `.env` hay API key lên repo.
5. **Kiểm tra trực tiếp trên trình duyệt trước khi tạo PR.** Mở file `index.html` bằng cách nhấp đúp (double-click) để kiểm tra luồng hoạt động và đảm bảo không có lỗi trên console.
