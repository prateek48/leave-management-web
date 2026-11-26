import { useMutation } from "@apollo/client";
import { APPLY_LEAVE, DASHBOARD } from "../../../api/leaves";

export function useApplyLeave() {
  return useMutation(APPLY_LEAVE, { refetchQueries: [DASHBOARD] });
}
