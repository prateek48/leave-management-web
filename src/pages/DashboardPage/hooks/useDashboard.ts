import { useSuspenseQuery } from "@apollo/client";
import { DASHBOARD } from "../../../api/leaves";
import type { DashboardData } from "../../../types/leave";

export function useDashboard() {
  return useSuspenseQuery<DashboardData>(DASHBOARD);
}
