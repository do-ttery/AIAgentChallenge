import { useId, useState } from "react";
import { formatPhone, isValidPhone, maskPhone } from "../utils/phone.js";
import styles from "./PhoneSubscribeCard.module.css";

/* T-31 — 카카오 알림톡 신청 카드 (고객 화면, QR 랜딩 안에 들어갈 자리).

   지금은 UI만 있다. 실제 저장·발송은 T-30(제공사 선정·템플릿 승인) 이후에 붙인다.
   그래서 신청 동작은 onSubmit prop으로 밖에서 주입한다 — 미리보기 화면은 mock 함수를,
   실제 연동 때는 API 호출 함수를 넘기면 카드 코드는 그대로다.

   onSubmit({ sessionId, phone }) → Promise<{ ok: true } | { ok: false, error: string }>
   phone은 숫자 11자리 문자열로 넘긴다 (하이픈 제거).

   아직 정해지지 않은 것 (임의로 정하지 않음 — CLAUDE.md):
   - Web Push 신청과 "대체"인지 "병행"인지 → 이 카드는 단독으로도, 기존 카드 옆에도 놓을 수 있게 만듦
   - 전화번호 보관·파기 기간 → 동의 문구의 보관 기간은 자리만 두고 비워 둠 */
export default function PhoneSubscribeCard({ sessionId, onSubmit }) {
  const inputId = useId();
  const errorId = useId();
  const [phone, setPhone] = useState("");
  const [touched, setTouched] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [doneFor, setDoneFor] = useState(null);

  const valid = isValidPhone(phone);
  const showInputError = touched && phone !== "" && !valid;
  const canSubmit = valid && agreed && !submitting;

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const result = await onSubmit({ sessionId, phone: phone.replace(/\D/g, "") });
      if (!result.ok) {
        setSubmitError(result.error);
        return;
      }
      setDoneFor(phone);
    } catch (err) {
      console.error("[PhoneSubscribeCard] 알림톡 신청 실패", err);
      setSubmitError("신청에 실패했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      setSubmitting(false);
    }
  }

  if (doneFor) {
    return (
      <p className={styles.done}>
        <span className={styles.doneIcon} aria-hidden="true">💬</span>
        <span>
          <b>알림톡 신청 완료</b> — {maskPhone(doneFor)}로 출발할 시점과 완료 시점에 카카오톡
          알림을 보내드릴게요.
        </span>
      </p>
    );
  }

  return (
    <form className={styles.card} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.title}>카카오톡으로 알림 받기</h2>
      <p className={styles.sub}>
        휴대폰 번호만 입력하면 출발할 시점과 완료 시점에 카카오톡으로 알려드려요. 앱 설치는
        필요 없어요.
      </p>

      <label htmlFor={inputId} className={styles.label}>
        휴대폰 번호
      </label>
      <input
        id={inputId}
        className={`${styles.input} ${showInputError ? styles.inputError : ""}`}
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        placeholder="010-0000-0000"
        value={phone}
        onChange={(e) => setPhone(formatPhone(e.target.value))}
        onBlur={() => setTouched(true)}
        aria-invalid={showInputError}
        aria-describedby={showInputError ? errorId : undefined}
      />
      {showInputError && (
        <p id={errorId} className={styles.hint}>
          010으로 시작하는 휴대폰 번호 11자리를 입력해 주세요.
        </p>
      )}

      {/* 개인정보 수집·이용 동의 — 필수. 보관 기간은 정책 확정 전이라 비워 둔다 */}
      <label className={styles.consent}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
        />
        <span>
          <b>(필수)</b> 알림 발송을 위한 휴대폰 번호 수집·이용에 동의해요
          <span className={styles.consentDetail}>
            수집 항목: 휴대폰 번호 · 목적: 세탁 진행 알림 발송 · 보관 기간: (정책 확정 후 기재)
          </span>
        </span>
      </label>

      <button type="submit" className={styles.button} disabled={!canSubmit}>
        {submitting ? "신청 중…" : "알림톡 신청"}
      </button>

      {submitError && (
        <p className={styles.submitError} role="alert">
          {submitError}
        </p>
      )}

      <p className={styles.fineprint}>
        신청하지 않아도 이 화면에서 진행 상황은 계속 볼 수 있어요.
      </p>
    </form>
  );
}
