import StatusBadge from "../../components/StatusBadge.jsx";
import PhoneSubscribeCard from "../../components/PhoneSubscribeCard.jsx";
import { formatRange } from "../../utils/time.js";
import styles from "./LandingPage.module.css";

/* T-31 mock 미리보기 — 알림톡 신청 카드를 QR 랜딩 맥락 안에서 확인하는 개발용 화면.
   개발 서버에서만 라우트가 열린다 (App.jsx, import.meta.env.DEV).

   mock은 CLAUDE.md API Spec의 Machine 모양 그대로 둔다. 실제 연동 때는 LandingPage에
   카드를 넣고 onSubmit만 API 호출로 바꾸면 된다 — 대체/병행 결정 후. */

const now = Date.now();
const MOCK_MACHINE = {
  id: "m3",
  name: "세탁기 3",
  status: "RUNNING",
  needsAttention: false,
  attentionReason: null,
  session: {
    id: "s-mock-phone",
    machineId: "m3",
    startedAt: new Date(now - 12 * 60_000).toISOString(),
    endedAt: null,
    state: "RUNNING",
    etaFrom: new Date(now + 18 * 60_000).toISOString(),
    etaTo: new Date(now + 28 * 60_000).toISOString(),
    subscriberCount: 0,
  },
};

/* mock 신청 — 0.7초 뒤 성공. 번호 끝이 0000이면 실패 상태를 볼 수 있게 일부러 실패시킨다 */
function mockSubscribePhone({ phone }) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (phone.endsWith("0000")) {
        resolve({ ok: false, error: "지금은 알림톡 신청이 어려워요. 잠시 후 다시 시도해 주세요." });
        return;
      }
      resolve({ ok: true });
    }, 700);
  });
}

export default function PhoneSubscribePreview() {
  const { name, status, session } = MOCK_MACHINE;

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.head}>
          <p className={styles.brand}>
            <img src="/mascot.png" alt="" aria-hidden="true" className={styles.mascot} /> 빨래집사
          </p>
          <p className={styles.store}>mock 미리보기 · T-31</p>
        </header>

        <section className={styles.hero}>
          <p className={styles.machineNo}>MACHINE 03</p>
          <div className={styles.heroTop}>
            <h1 className={styles.machineName}>{name}</h1>
            <StatusBadge status={status} onDark />
          </div>
          <p className={styles.detect}>종료 예상 {formatRange(session.etaFrom, session.etaTo)}</p>
        </section>

        <PhoneSubscribeCard sessionId={session.id} onSubmit={mockSubscribePhone} />
      </div>
    </main>
  );
}
