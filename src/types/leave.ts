export type Leave = {
  id: string;
  days: number;
  status: string;
  createdAt: string;
};

export type Me = {
  id: string;
  name: string;
  email: string;
  totalLeaves: number;
  remainingLeaves: number;
  leaves: Leave[];
};

export type DashboardData = {
  me: Me;
};
