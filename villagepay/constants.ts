import { BankDetails, BankOption } from './types';

export const VILLAGE_BANK_DETAILS: BankDetails = {
  bankName: "ธนาคารกสิกรไทย (KBANK)",
  accountName: "นิติบุคคลหมู่บ้าน สุขใจวิลล่า3",
  accountNumber: "xxx-x-x0104-x",
  branch: "สาขาถนนสุขุมวิท"
};

export const THAI_BANKS: BankOption[] = [
  { code: 'KBANK', name: 'ธนาคารกสิกรไทย', color: '#138f2d' },
  { code: 'SCB', name: 'ธนาคารไทยพาณิชย์', color: '#4e2e7f' },
  { code: 'BBL', name: 'ธนาคารกรุงเทพ', color: '#1e4598' },
  { code: 'KTB', name: 'ธนาคารกรุงไทย', color: '#00a5e3' },
  { code: 'BAY', name: 'ธนาคารกรุงศรีอยุธยา', color: '#fec43b' },
  { code: 'TTB', name: 'ธนาคารทหารไทยธนชาต', color: '#1428a0' },
  { code: 'GSB', name: 'ธนาคารออมสิน', color: '#eb198d' },
  { code: 'BAAC', name: 'ธนาคารเพื่อการเกษตรฯ', color: '#4b9b1d' },
];

export const APP_CONFIG = {
  villageName: "หมู่บ้านสุขใจวิลล่า3",
  paymentTitle: "ชำระค่าส่วนกลาง",
  // In a real app, this would be the actual QR image asset
  qrPlaceholder: "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=PromptPay-Payload-Here",
  promptPayName: "น.ส. บุริมนาถ ยะติ และ นาย วิชัย แสนเพชร",
  promptPayID: "xxx-x-x0104-x",
  refNoExample: "004999228110382"
};