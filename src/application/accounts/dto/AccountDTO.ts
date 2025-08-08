export interface AccountDTO {
  id: string;
  customerId: string;
  balance: number;
  status: 'active' | 'closed';
  openedAt: string; // ISO
}