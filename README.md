# Nguyễn Ngọc Anh Tú · k4z3x0r

[Website](https://k4z3x0r.github.io/) · [English](https://k4z3x0r.github.io/?lang=en) · [Tài liệu](https://k4z3x0r.github.io/#docs) · [Bản phát hành](https://k4z3x0r.github.io/#releases)

Hồ sơ an ninh mạng của Nguyễn Ngọc Anh Tú, tập trung vào phân tích ngược DEX và ELF64 cùng phòng vệ mạng và DNS trên iOS. Dữ liệu được tổng hợp từ các kho của [k4z3x0r](https://github.com/k4z3x0r). Website lấy danh sách Android theo thẻ ổn định, quy tắc từ tài liệu iOS, mã SHA-256 từ danh mục VMware và số liệu theo ngày từ kho hồ sơ. Không có dịch vụ phân tích người truy cập.

## Chạy tại máy

Dùng Python 3.11 trở lên. Chạy `python -m http.server 8080 --directory public --bind 127.0.0.1` và mở http://127.0.0.1:8080/. Dữ liệu mẫu đã có trong kho. Để cập nhật, dùng GitHub CLI đã đăng nhập rồi chạy `python scripts/refresh.py`. Chạy `python scripts/check.py` và `node --check public/app.js` trước khi đẩy mã.

## Triển khai

GitHub Actions dựng lại danh mục khi cập nhật main, khi chạy thủ công và bốn lần mỗi ngày. Quy trình chỉ phát hành thư mục public khi kiểm tra thành công. Dữ liệu đang phục vụ có thể mới hơn bản mẫu trong kho. Nếu cần quay lại giao diện trước, hoàn tác thay đổi bằng git revert rồi chạy lại quy trình. Bản phát hành ứng dụng và website được quản lý riêng.

## Đóng góp và bảo mật

Gửi đề xuất giao diện qua [Issues](https://github.com/k4z3x0r/k4z3x0r.github.io/issues). Với lỗi dữ liệu, vui lòng dẫn tới tài liệu nguồn cùng thời điểm quan sát. Không gửi nhật ký riêng tư, thông tin tài khoản hay mã truy cập. Xem [quy trình báo cáo bảo mật](SECURITY.md).
