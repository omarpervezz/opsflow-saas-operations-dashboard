export type CustomerStatus = "active" | "trial" | "at-risk" | "churned";

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  plan: string;
  mrr: number;
  healthScore: number;
  status: CustomerStatus;
}

export interface Subscription {
  id: string;
  customerName: string;
  plan: string;
  amount: number;
  renewalDate: string;
  paymentStatus: "paid" | "pending" | "failed";
}

export interface Ticket {
  id: string;
  title: string;
  customer: string;
  priority: "low" | "medium" | "high";
  status: "open" | "in-progress" | "resolved";
}

export interface Task {
  id: string;
  title: string;
  status: "backlog" | "in-progress" | "review" | "done";
}

export interface RevenueMetric {
  month: string;
  revenue: number;
}
