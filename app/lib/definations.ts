export type Invoice = {
  id: string;
  customer_id: string;
  amout: number;
  date: string;
  status: "pending" | "paid";
};
