export interface SyncWithdrawResponse {
  data: {
    synced_success: string[];
    synced_failed: string[];
  };
}
