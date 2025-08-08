export interface IBankWithdrawBodyPostData {
  withdraw_code: string;
  bank: string;
  account_name: string;
  account_number: string;
  document_number: string;
  amount: number;
}
