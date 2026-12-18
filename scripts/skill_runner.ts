import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
