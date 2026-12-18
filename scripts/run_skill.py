#!/usr/bin/env python3
"""Python runner and input validator for ent-franchise-legal-dossier."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "022",
  "slug": "ent-franchise-legal-dossier",
  "title": "Chuẩn bị hồ sơ pháp lý Nhượng quyền thương mại",
  "description": "Hướng dẫn kiểm tra điều kiện 1 năm hoạt động của hệ thống nhượng quyền, soạn thảo Bản giới thiệu về nhượng quyền thương mại (FDD), Hợp đồng nhượng quyền và thực hiện thủ tục đăng ký/báo cáo theo pháp luật thương mại Việt Nam.",
  "category": "Pháp lý Doanh nghiệp & Đăng ký Kinh doanh",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Thông tin Bên nhượng quyền",
      "detail": "Giấy chứng nhận ĐKDN, ngày thành lập hệ thống dự kiến nhượng quyền và báo cáo tài chính năm gần nhất."
    },
    {
      "field": "Tài sản sở hữu trí tuệ",
      "detail": "Tình trạng bảo hộ nhãn hiệu (đã nộp đơn hay đã có Giấy chứng nhận), bí quyết kinh doanh và sổ tay vận hành."
    },
    {
      "field": "Phạm vi nhượng quyền",
      "detail": "Nhượng quyền trong nước, từ nước ngoài vào Việt Nam, hay từ Việt Nam ra nước ngoài; nhượng quyền đơn lẻ hay độc quyền khu vực."
    },
    {
      "field": "Cấu trúc tài chính",
      "detail": "Phí nhượng quyền ban đầu (Franchise Fee), phí duy trì hằng tháng (Royalty Fee), phí marketing và quy định nguồn cung ứng nguyên liệu."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra điều kiện pháp lý của Bên nhượng quyền",
      "actions": [
        "Xác minh hệ thống kinh doanh dự định dùng để nhượng quyền đã hoạt động được ít nhất 01 năm (tính từ khi cơ sở kinh doanh đầu tiên đi vào hoạt động).",
        "Kiểm tra tình trạng pháp lý của nhãn hiệu và các đối tượng sở hữu trí tuệ đi kèm."
      ]
    },
    {
      "stepTitle": "Xác định nghĩa vụ đăng ký hoặc báo cáo với cơ quan quản lý",
      "actions": [
        "Xác định: Nhượng quyền trong nước và từ Việt Nam ra nước ngoài được miễn đăng ký tại Bộ/Sở Công Thương (theo NĐ 08/2018/NĐ-CP), nhưng phải thực hiện chế độ báo cáo định kỳ cho Sở Công Thương.",
        "Nếu là Nhượng quyền từ nước ngoài vào Việt Nam (bao gồm cả từ khu chế xuất/khu phi thuế quan): Bắt buộc nộp hồ sơ đăng ký hoạt động nhượng quyền thương mại tại Bộ Công Thương trước khi thực hiện."
      ]
    },
    {
      "stepTitle": "Soạn thảo Bản giới thiệu về nhượng quyền thương mại (FDD)",
      "actions": [
        "Soạn đầy đủ các thông tin bắt buộc theo mẫu Phụ lục III Thông tư 09/2006/TT-BTM (thông tin bên nhượng quyền, mô tả hệ thống, phí ban đầu, quyền và nghĩa vụ, báo cáo tài chính...).",
        "Đảm bảo gửi FDD và mẫu Hợp đồng nhượng quyền cho bên dự kiến nhận quyền chậm nhất 15 ngày làm việc trước khi ký kết hợp đồng chính thức."
      ]
    },
    {
      "stepTitle": "Soạn thảo Hợp đồng nhượng quyền và Sổ tay vận hành",
      "actions": [
        "Soạn Hợp đồng nhượng quyền quy định rõ quyền sử dụng nhãn hiệu, chuẩn mực chất lượng, đào tạo, kiểm soát nguồn cung, bảo mật thông tin và điều khoản không cạnh tranh.",
        "Đính kèm Sổ tay vận hành (Operation Manual) làm phụ lục không thể tách rời của hợp đồng."
      ]
    },
    {
      "stepTitle": "Thực hiện đăng ký (nếu có yếu tố nước ngoài) và báo cáo định kỳ",
      "actions": [
        "Nộp hồ sơ đăng ký tại Bộ Công Thương (nếu nhận quyền từ nước ngoài) kèm bản giới thiệu đã được hợp pháp hóa lãnh sự và dịch công chứng.",
        "Thiết lập lịch báo cáo hoạt động nhượng quyền định kỳ hằng năm (chậm nhất ngày 15/01) gửi Sở Công Thương theo quy định."
      ]
    }
  ],
  "rules": [
    "Điều kiện 1 năm bắt buộc: Hệ thống kinh doanh dự định dùng để nhượng quyền phải đã được hoạt động ít nhất 01 năm (Điều 5 NĐ 35/2006/NĐ-CP được sửa đổi bởi NĐ 08/2018/NĐ-CP).",
    "Thời hạn cung cấp tài liệu trước khi ký: Bên nhượng quyền phải giao Bản giới thiệu về nhượng quyền thương mại và hợp đồng mẫu cho bên dự kiến nhận quyền ít nhất 15 ngày làm việc trước khi ký hợp đồng.",
    "Phân biệt nghĩa vụ đăng ký: Nhượng quyền trong nước KHÔNG phải đăng ký với Bộ/Sở Công Thương; Nhượng quyền từ nước ngoài vào Việt Nam BẮT BUỘC phải đăng ký tại Bộ Công Thương."
  ],
  "pitfalls": [
    "Ký hợp đồng nhượng quyền khi mô hình chưa hoạt động đủ 01 năm hoặc chưa gửi Bản giới thiệu FDD trước 15 ngày làm việc.",
    "Lách luật bằng cách đặt tên là 'Hợp đồng hợp tác kinh doanh' hoặc 'Hợp đồng chuyển giao công nghệ' nhưng bản chất vẫn là nhượng quyền thương mại, dẫn đến rủi ro bị tuyên vô hiệu hoặc phạt hành chính.",
    "Nhận nhượng quyền từ thương hiệu nước ngoài nhưng quên làm thủ tục đăng ký tại Bộ Công Thương trước khi thanh toán phí nhượng quyền."
  ],
  "checklist": [
    "Báo cáo đánh giá điều kiện nhượng quyền (thời gian 1 năm, tình trạng nhãn hiệu, nghĩa vụ đăng ký).",
    "Bản giới thiệu về nhượng quyền thương mại (FDD) theo mẫu quy định.",
    "Dự thảo Hợp đồng nhượng quyền thương mại kèm khung Sổ tay vận hành.",
    "Bộ hồ sơ đăng ký tại Bộ Công Thương (nếu nhận quyền từ nước ngoài) và lịch báo cáo định kỳ."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
