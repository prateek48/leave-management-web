import type { Leave } from "../../../types/leave";
import { appliedOn } from "../../../utils/dates";
import styles from "./LeaveTable.module.css";

export function LeaveTable({ leaves }: { leaves: Leave[] }) {
  if (leaves.length === 0) {
    return <p className={styles.empty}>No leaves yet.</p>;
  }

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Applied on</th>
          <th>Days</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {leaves.map((leave) => (
          <tr key={leave.id}>
            <td>{appliedOn(leave.createdAt)}</td>
            <td>{leave.days}</td>
            <td>{leave.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
