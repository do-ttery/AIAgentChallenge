/* T-31 — 고객 알림톡 신청용 휴대폰 번호 처리.
   카카오 알림톡은 휴대폰으로만 받으므로 010 번호만 받는다 (유선·011 등 구번호 제외).
   저장·전송 형식은 아직 정하지 않았다 — 서버 연동 시 subscription.phone 형식에 맞춘다. */

const PHONE_DIGITS = 11;

function digitsOf(value) {
  return String(value ?? "").replace(/\D/g, "").slice(0, PHONE_DIGITS);
}

/* 입력 중에도 보기 좋게 하이픈을 넣는다: 010 → 010-1 → 010-1234 → 010-1234-5678 */
export function formatPhone(value) {
  const digits = digitsOf(value);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export function isValidPhone(value) {
  const raw = String(value ?? "").replace(/\D/g, "");
  return /^010\d{8}$/.test(raw);
}

/* 신청 완료 화면에서 번호를 다시 보여줄 때 가운데를 가린다 (어깨 너머 노출 방지) */
export function maskPhone(value) {
  if (!isValidPhone(value)) return "";
  const digits = digitsOf(value);
  return `${digits.slice(0, 3)}-****-${digits.slice(7)}`;
}
