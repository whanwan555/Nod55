export interface BankDetails {
  bankName: string;
  accountName: string;
  accountNumber: string;
  branch?: string;
}

export interface BankOption {
  code: string;
  name: string;
  color: string;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export type PaymentMethod = 'qr' | 'bank' | 'card';

export interface PaymentRecord {
  id: string;
  date: string;
  houseNo: string;
  amount: number;
  method: PaymentMethod;
  status: 'pending' | 'approved' | 'rejected';
  slipUrl?: string;
  bank?: string;
}

export type AppView = 'home' | 'admin-login' | 'admin-dashboard';

export interface AppConfig {
  villageName: string;
  paymentTitle: string;
  qrPlaceholder: string;
  promptPayName: string;
  promptPayID: string;
  refNoExample: string;
  contactPhone?: string;
}
