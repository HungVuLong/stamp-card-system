# stamp-card-system

- Nhóm: 3 người
  - Leader: ゴー・カック・クオン
  - FE: グエン・グエン・フイ
  - BE: フーン・ブ・ロン
- Chủ đề: stamp-card-system
- Khách hàng: (khách hàng trong danh sách chủ đề)
- Thao tác trình bày: (thao tác sẽ bấm khi trình bày)

## Cách chạy

Không cần cài đặt gì. Nhấp đúp (double-click) vào file `index.html` để mở trong trình duyệt.

Không có server hay cơ sở dữ liệu. Dữ liệu được lưu trong `localStorage` của trình duyệt.

## Công nghệ

- Chỉ dùng **HTML, CSS, JavaScript thuần**.
- Lưu dữ liệu bằng `localStorage`.
- Dùng emoji/màu sắc thay cho hình ảnh.

## Vai trò và file phụ trách

Mỗi vai trò chỉ sửa file của mình. Nhờ vậy ba người có thể làm cùng lúc mà không bị xung đột.

| Vai trò | Làm gì | File phụ trách |
|---|---|---|
| Leader | Khung ứng dụng, giao ước giữa FE và BE, chuyển màn hình, kiểm tra cuối | `index.html`, `js/app.js`, `docs/api.md`, `README.md` |
| FE | Màn hình người dùng nhìn thấy và bấm vào, hiển thị kết quả và lỗi | `js/ui/*.js`, `css/*.css` |
| BE | Dữ liệu và quy tắc: lưu, đọc, kiểm tra, tính toán. Không đụng vào giao diện (DOM) | `js/api/*.js`, `js/store.js`, `js/rules.js` |

- `docs/api.md` là giao ước giữa FE và BE (tên hàm, tham số, giá trị trả về). Muốn đổi thì FE và BE thống nhất trước, rồi Leader sửa
- FE chỉ gọi các hàm trong `js/api/`. FE không đọc `localStorage` trực tiếp
- Các hàm của BE là `async` và trả về `Promise`, giống như một server thật. Khi lỗi thì `throw new Error("thông báo")`
- Không thêm thư viện ngoài

## Cách làm việc

1. Yêu cầu nằm ở `docs/requirements.md`, task nằm ở `docs/tasks.md` (khoảng 15 task, mỗi vai trò khoảng 5 task)
2. Dùng `/create-issues` để chuyển các task thành Issue trên GitHub
3. **Khi bắt đầu một task, dùng `/start-task <vai trò>`** (ví dụ `/start-task FE`). Bạn sẽ trở thành người phụ trách Issue đó và một nhánh mới sẽ được tạo
4. Task 1 (Leader) làm trước. Sau khi Task 1 được merge, FE và BE bắt đầu cùng lúc
5. Ghi `Closes #số` trong phần mô tả của PR. Khi PR được merge vào main, Issue sẽ tự đóng
6. **Người tạo PR không tự merge.** Một người khác trong nhóm chuyển sang nhánh đó, mở `index.html` bằng double-click để kiểm tra "Điều kiện hoàn thành" và đảm bảo không có lỗi trong console, rồi merge
