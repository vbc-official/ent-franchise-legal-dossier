# Chuẩn bị hồ sơ pháp lý Nhượng quyền thương mại

> **Nhóm chuyên môn:** Pháp lý Doanh nghiệp & Đăng ký Kinh doanh | **Kho độc lập:** `vbc-official/ent-franchise-legal-dossier` | **Giấy phép:** MIT

Hướng dẫn kiểm tra điều kiện 1 năm hoạt động của hệ thống nhượng quyền, soạn thảo Bản giới thiệu về nhượng quyền thương mại (FDD), Hợp đồng nhượng quyền và thực hiện thủ tục đăng ký/báo cáo theo pháp luật thương mại Việt Nam.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Chuẩn bị hồ sơ pháp lý Nhượng quyền thương mại** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp sở hữu mô hình kinh doanh (F&B, bán lẻ, giáo dục, spa...) muốn đóng gói mô hình để nhượng quyền cho đối tác trong nước hoặc nhận quyền từ nước ngoài.
- Cần kiểm tra điều kiện tối thiểu 01 năm hoạt động và nghĩa vụ đăng ký hoạt động nhượng quyền với Bộ Công Thương.
- Cần soạn thảo Bản giới thiệu nhượng quyền thương mại (FDD) và Hợp đồng nhượng quyền thương mại bảo vệ thương hiệu.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ent-franchise-legal-dossier` để thực hiện: Chuẩn bị hồ sơ pháp lý Nhượng quyền thương mại."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Chuẩn bị hồ sơ pháp lý Nhượng quyền thương mại."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Chuẩn bị hồ sơ pháp lý Nhượng quyền thương mại."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Thương mại số 36/2005/QH11 (Mục 8 Chương VI về Nhượng quyền thương mại).
- Nghị định 35/2006/NĐ-CP và Nghị định 08/2018/NĐ-CP sửa đổi về hoạt động nhượng quyền thương mại.
- Thông tư 09/2006/TT-BTM hướng dẫn đăng ký hoạt động nhượng quyền thương mại.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin Bên nhượng quyền** | Giấy chứng nhận ĐKDN, ngày thành lập hệ thống dự kiến nhượng quyền và báo cáo tài chính năm gần nhất. |
| **Tài sản sở hữu trí tuệ** | Tình trạng bảo hộ nhãn hiệu (đã nộp đơn hay đã có Giấy chứng nhận), bí quyết kinh doanh và sổ tay vận hành. |
| **Phạm vi nhượng quyền** | Nhượng quyền trong nước, từ nước ngoài vào Việt Nam, hay từ Việt Nam ra nước ngoài; nhượng quyền đơn lẻ hay độc quyền khu vực. |
| **Cấu trúc tài chính** | Phí nhượng quyền ban đầu (Franchise Fee), phí duy trì hằng tháng (Royalty Fee), phí marketing và quy định nguồn cung ứng nguyên liệu. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thông tin Bên nhượng quyền": "<Giấy chứng nhận ĐKDN, ngày thành lập hệ thống dự>",
  "Tài sản sở hữu trí tuệ": "<Tình trạng bảo hộ nhãn hiệu (đã nộp đơn hay đã c>",
  "Phạm vi nhượng quyền": "<Nhượng quyền trong nước, từ nước ngoài vào Việt >",
  "Cấu trúc tài chính": "<Phí nhượng quyền ban đầu (Franchise Fee), phí du>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra điều kiện pháp lý của Bên nhượng quyền
  - Xác minh hệ thống kinh doanh dự định dùng để nhượng quyền đã hoạt động được ít nhất 01 năm (tính từ khi cơ sở kinh doanh đầu tiên đi vào hoạt động).
  - Kiểm tra tình trạng pháp lý của nhãn hiệu và các đối tượng sở hữu trí tuệ đi kèm.

### Bước 2: Xác định nghĩa vụ đăng ký hoặc báo cáo với cơ quan quản lý
  - Xác định: Nhượng quyền trong nước và từ Việt Nam ra nước ngoài được miễn đăng ký tại Bộ/Sở Công Thương (theo NĐ 08/2018/NĐ-CP), nhưng phải thực hiện chế độ báo cáo định kỳ cho Sở Công Thương.
  - Nếu là Nhượng quyền từ nước ngoài vào Việt Nam (bao gồm cả từ khu chế xuất/khu phi thuế quan): Bắt buộc nộp hồ sơ đăng ký hoạt động nhượng quyền thương mại tại Bộ Công Thương trước khi thực hiện.

### Bước 3: Soạn thảo Bản giới thiệu về nhượng quyền thương mại (FDD)
  - Soạn đầy đủ các thông tin bắt buộc theo mẫu Phụ lục III Thông tư 09/2006/TT-BTM (thông tin bên nhượng quyền, mô tả hệ thống, phí ban đầu, quyền và nghĩa vụ, báo cáo tài chính...).
  - Đảm bảo gửi FDD và mẫu Hợp đồng nhượng quyền cho bên dự kiến nhận quyền chậm nhất 15 ngày làm việc trước khi ký kết hợp đồng chính thức.

### Bước 4: Soạn thảo Hợp đồng nhượng quyền và Sổ tay vận hành
  - Soạn Hợp đồng nhượng quyền quy định rõ quyền sử dụng nhãn hiệu, chuẩn mực chất lượng, đào tạo, kiểm soát nguồn cung, bảo mật thông tin và điều khoản không cạnh tranh.
  - Đính kèm Sổ tay vận hành (Operation Manual) làm phụ lục không thể tách rời của hợp đồng.

### Bước 5: Thực hiện đăng ký (nếu có yếu tố nước ngoài) và báo cáo định kỳ
  - Nộp hồ sơ đăng ký tại Bộ Công Thương (nếu nhận quyền từ nước ngoài) kèm bản giới thiệu đã được hợp pháp hóa lãnh sự và dịch công chứng.
  - Thiết lập lịch báo cáo hoạt động nhượng quyền định kỳ hằng năm (chậm nhất ngày 15/01) gửi Sở Công Thương theo quy định.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Điều kiện 1 năm bắt buộc: Hệ thống kinh doanh dự định dùng để nhượng quyền phải đã được hoạt động ít nhất 01 năm (Điều 5 NĐ 35/2006/NĐ-CP được sửa đổi bởi NĐ 08/2018/NĐ-CP).
- Thời hạn cung cấp tài liệu trước khi ký: Bên nhượng quyền phải giao Bản giới thiệu về nhượng quyền thương mại và hợp đồng mẫu cho bên dự kiến nhận quyền ít nhất 15 ngày làm việc trước khi ký hợp đồng.
- Phân biệt nghĩa vụ đăng ký: Nhượng quyền trong nước KHÔNG phải đăng ký với Bộ/Sở Công Thương; Nhượng quyền từ nước ngoài vào Việt Nam BẮT BUỘC phải đăng ký tại Bộ Công Thương.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Ký hợp đồng nhượng quyền khi mô hình chưa hoạt động đủ 01 năm hoặc chưa gửi Bản giới thiệu FDD trước 15 ngày làm việc.
- [!] Lách luật bằng cách đặt tên là 'Hợp đồng hợp tác kinh doanh' hoặc 'Hợp đồng chuyển giao công nghệ' nhưng bản chất vẫn là nhượng quyền thương mại, dẫn đến rủi ro bị tuyên vô hiệu hoặc phạt hành chính.
- [!] Nhận nhượng quyền từ thương hiệu nước ngoài nhưng quên làm thủ tục đăng ký tại Bộ Công Thương trước khi thanh toán phí nhượng quyền.

### Checklist đầu ra bắt buộc
- [ ] Báo cáo đánh giá điều kiện nhượng quyền (thời gian 1 năm, tình trạng nhãn hiệu, nghĩa vụ đăng ký).
- [ ] Bản giới thiệu về nhượng quyền thương mại (FDD) theo mẫu quy định.
- [ ] Dự thảo Hợp đồng nhượng quyền thương mại kèm khung Sổ tay vận hành.
- [ ] Bộ hồ sơ đăng ký tại Bộ Công Thương (nếu nhận quyền từ nước ngoài) và lịch báo cáo định kỳ.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ent-franchise-legal-dossier.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ent-franchise-legal-dossier` (Windows) hoặc `~/.gemini/config/plugins/ent-franchise-legal-dossier` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ent-franchise-legal-dossier/` vào `.agents/skills/ent-franchise-legal-dossier` hoặc `.claude/skills/ent-franchise-legal-dossier`.

### Cấu trúc tệp trong Repository
```text
ent-franchise-legal-dossier/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ent-franchise-legal-dossier/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
