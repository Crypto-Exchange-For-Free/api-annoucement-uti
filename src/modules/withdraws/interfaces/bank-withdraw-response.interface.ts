export interface IBankWithdrawResponse {
  data: {
    txn_id: string;
    withdraw_code: string;
  };
}
