import { useNavigate } from "react-router-dom";
import { client } from "../../api/client";
import { useAuthStore } from "../../store/auth";
import { ApplyLeaveForm } from "./components/ApplyLeaveForm";
import { LeaveTable } from "./components/LeaveTable";
import { useDashboard } from "./hooks/useDashboard";
import styles from "./DashboardPage.module.css";

export function DashboardPage() {
  const navigate = useNavigate();
  const clearToken = useAuthStore((state) => state.clearToken);
  const { data } = useDashboard();
  const me = data.me;
  const used = me.totalLeaves - me.remainingLeaves;

  function logOut() {
    navigate("/login");
    clearToken();
    client.clearStore();
  }

  return (
    <section className={styles.dashboard}>
      <header>
        <h1>Leave dashboard</h1>
        <div className={styles.who}>
          <span>{me.name} · {me.email}</span>
          <button type="button" className={styles.ghost} onClick={logOut}>Log out</button>
        </div>
      </header>
      <div className={styles.stats}>
        <article>
          <p>Total quota</p>
          <strong>{me.totalLeaves} days</strong>
        </article>
        <article>
          <p>Used</p>
          <strong>{used} days</strong>
        </article>
        <article className={styles.remaining}>
          <p>Remaining</p>
          <strong>{me.remainingLeaves} days</strong>
        </article>
      </div>
      <h2>Apply for leave</h2>
      <ApplyLeaveForm />
      <h2>My leaves</h2>
      <LeaveTable leaves={me.leaves} />
    </section>
  );
}
