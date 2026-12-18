#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="022"
SKILL_SLUG="ent-franchise-legal-dossier"
REPO_URL="https://github.com/vbc-official/ent-franchise-legal-dossier.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin Bên nhượng quyền" "Giấy chứng nhận ĐKDN, ngày thành lập hệ thống dự kiến nhượng quyền và báo cáo tài chính năm gần nhất."
  printf '  - %s: %s\n' "Tài sản sở hữu trí tuệ" "Tình trạng bảo hộ nhãn hiệu (đã nộp đơn hay đã có Giấy chứng nhận), bí quyết kinh doanh và sổ tay vận hành."
  printf '  - %s: %s\n' "Phạm vi nhượng quyền" "Nhượng quyền trong nước, từ nước ngoài vào Việt Nam, hay từ Việt Nam ra nước ngoài; nhượng quyền đơn lẻ hay độc quyền khu vực."
  printf '  - %s: %s\n' "Cấu trúc tài chính" "Phí nhượng quyền ban đầu (Franchise Fee), phí duy trì hằng tháng (Royalty Fee), phí marketing và quy định nguồn cung ứng nguyên liệu."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Báo cáo đánh giá điều kiện nhượng quyền (thời gian 1 năm, tình trạng nhãn hiệu, nghĩa vụ đăng ký)."
  printf '%s\n' "2. [ ] Bản giới thiệu về nhượng quyền thương mại (FDD) theo mẫu quy định."
  printf '%s\n' "3. [ ] Dự thảo Hợp đồng nhượng quyền thương mại kèm khung Sổ tay vận hành."
  printf '%s\n' "4. [ ] Bộ hồ sơ đăng ký tại Bộ Công Thương (nếu nhận quyền từ nước ngoài) và lịch báo cáo định kỳ."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
