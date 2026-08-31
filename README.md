# Sổ báo giảng Hoá học — Trường THPT Nguyễn Văn Trỗi

Ứng dụng web ghi sổ báo giảng, ghi đầu bài môn Hoá học, năm học 2026 – 2027.
Dùng trực tiếp trên điện thoại, cài được ra màn hình chính, chạy cả khi không có mạng.

## Có gì

- 35 tuần thực học, sẵn mốc ngày nghỉ lễ, Tết và các ngày kỉ niệm trong năm học.
- Chọn lớp và tiết theo PPCT là **tên bài hiện ra sẵn** — dữ liệu lấy từ Kế hoạch giáo dục
  của giáo viên môn Hoá học 10, 11, 12 (Phụ lục III).
- Gợi ý tiết đúng tiến độ: tuần *n* ⇒ tiết 2*n*–1 và 2*n* (chính khoá), tiết CĐ*n* (chuyên đề).
- Cảnh báo sớm/chậm tiến độ so với kế hoạch và nhắc các tiết kiểm tra định kì.
- Nhắc rà soát dạy bù ở những tuần có ngày nghỉ lễ.
- In theo đúng mẫu sổ báo giảng khổ A4 (trên điện thoại chọn *Lưu thành PDF*).

## Dữ liệu

Các tiết đã ghi và tên giáo viên **chỉ lưu trong bộ nhớ trình duyệt của máy đang dùng**,
không gửi đi đâu. Đổi máy hoặc xoá dữ liệu duyệt web là mất, nên dùng nút
**Sao lưu dữ liệu** để chép đoạn JSON ra ngoài giữ dự phòng.

## Tệp trong kho

| Tệp | Vai trò |
| --- | --- |
| `index.html` | Toàn bộ ứng dụng: giao diện, dữ liệu PPCT, bản in |
| `manifest.webmanifest` | Khai báo để cài ra màn hình chính |
| `sw.js` | Service worker, cho phép mở khi không có mạng |
| `icon-*.png` | Biểu tượng ứng dụng |

## Khi sửa nội dung

Sau khi sửa `index.html`, mở `sw.js` và tăng số phiên bản:

```js
const PHIEN_BAN = "sbg-v2";
```

Không tăng thì các máy đã cài vẫn dùng bản cũ trong bộ nhớ đệm.
