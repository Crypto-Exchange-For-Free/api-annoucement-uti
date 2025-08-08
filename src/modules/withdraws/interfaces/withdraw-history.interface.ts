export interface IWithdrawHistory {
  withdraw_code: string;
  amount: number;
  fee: number;
  txn_id: string;
  state: string;
  currency_id: string;
  created_at: Date;
}
