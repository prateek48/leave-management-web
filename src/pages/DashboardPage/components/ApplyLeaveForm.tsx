import { useState } from "react";
import { messageOf } from "../../../utils/errors";
import { parseDays } from "../../../utils/days";
import { useApplyLeave } from "../hooks/useApplyLeave";
import styles from "./ApplyLeaveForm.module.css";

export function ApplyLeaveForm() {
  const [days, setDays] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [applyLeave, applyState] = useApplyLeave();

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        const parsed = parseDays(days);
        if (parsed == null) {
          setInvalid(true);
          return;
        }
        setInvalid(false);
        applyLeave({ variables: { days: parsed } })
          .then(() => setDays(""))
          .catch(() => {});
      }}
    >
      <input
        aria-label="Number of days"
        placeholder="Number of days"
        inputMode="numeric"
        value={days}
        onChange={(event) => setDays(event.target.value)}
        required
      />
      <button type="submit" disabled={applyState.loading}>Apply</button>
      {invalid && <p className={styles.error}>Days must be at least 1</p>}
      {applyState.error && <p className={styles.error}>{messageOf(applyState.error)}</p>}
    </form>
  );
}
