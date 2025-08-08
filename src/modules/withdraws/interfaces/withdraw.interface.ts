export interface IWithdraw {
  withdraw_code: string;
  txn_id: string;
  status: 'success' | 'failed';
}
