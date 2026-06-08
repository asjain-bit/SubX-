export type InvoiceStatus = 'Uploaded' | 'Validated' | 'Pending' | 'Invoice Pending';

export interface Invoice {
  id: string;
  reqId: string;
  subscriptionId: string;
  toolName: string;
  duration: string;
  amount: number;
  status: InvoiceStatus;
  startDate: string;
  endDate: string;
  billingMonth: string;
  uploadedDate: string;
}

export const mockInvoices: Invoice[] = [
  // Figma Organization — SUB-001, REQ SUB-REQ-0001
  { id: 'INV-001', reqId: 'SUB-REQ-0001', subscriptionId: 'SUB-001', toolName: 'Figma Organization', duration: '12 Months', amount: 360, status: 'Uploaded', startDate: '2024-04-21', endDate: '2025-04-20', billingMonth: 'January', uploadedDate: '2024-01-28' },
  { id: 'INV-006', reqId: 'SUB-REQ-0001', subscriptionId: 'SUB-001', toolName: 'Figma Organization', duration: '12 Months', amount: 360, status: 'Validated', startDate: '2024-04-21', endDate: '2025-04-20', billingMonth: 'February', uploadedDate: '2024-02-26' },
  { id: 'INV-007', reqId: 'SUB-REQ-0001', subscriptionId: 'SUB-001', toolName: 'Figma Organization', duration: '12 Months', amount: 360, status: 'Validated', startDate: '2024-04-21', endDate: '2025-04-20', billingMonth: 'March', uploadedDate: '2024-03-27' },
  { id: 'INV-008', reqId: 'SUB-REQ-0001', subscriptionId: 'SUB-001', toolName: 'Figma Organization', duration: '12 Months', amount: 360, status: 'Pending', startDate: '2024-04-21', endDate: '2025-04-20', billingMonth: 'April', uploadedDate: '2024-04-25' },

  // GitHub Copilot — SUB-004, REQ SUB-REQ-0002
  { id: 'INV-002', reqId: 'SUB-REQ-0002', subscriptionId: 'SUB-004', toolName: 'GitHub Copilot', duration: '1 Month', amount: 975, status: 'Validated', startDate: '2024-04-01', endDate: '2024-04-30', billingMonth: 'April', uploadedDate: '2024-04-15' },
  { id: 'INV-009', reqId: 'SUB-REQ-0002', subscriptionId: 'SUB-004', toolName: 'GitHub Copilot', duration: '1 Month', amount: 975, status: 'Uploaded', startDate: '2024-05-01', endDate: '2024-05-31', billingMonth: 'May', uploadedDate: '2024-05-12' },

  // Slack Enterprise — SUB-002, REQ SUB-REQ-0003
  { id: 'INV-003', reqId: 'SUB-REQ-0003', subscriptionId: 'SUB-002', toolName: 'Slack Enterprise', duration: '12 Months', amount: 1200, status: 'Pending', startDate: '2024-05-01', endDate: '2025-04-30', billingMonth: 'May', uploadedDate: '2024-05-20' },
  { id: 'INV-010', reqId: 'SUB-REQ-0003', subscriptionId: 'SUB-002', toolName: 'Slack Enterprise', duration: '12 Months', amount: 1200, status: 'Invoice Pending', startDate: '2024-06-01', endDate: '2025-05-31', billingMonth: 'June', uploadedDate: '' },

  // Miro Business — SUB-REQ-0005 (no subscription mapping, uses REQ only)
  { id: 'INV-005', reqId: 'SUB-REQ-0005', subscriptionId: '', toolName: 'Miro Business', duration: '12 Months', amount: 240, status: 'Uploaded', startDate: '2024-03-15', endDate: '2025-03-14', billingMonth: 'March', uploadedDate: '2024-03-20' },

  // Notion Team — SUB-005
  { id: 'INV-011', reqId: 'SUB-REQ-0005', subscriptionId: 'SUB-005', toolName: 'Notion Team', duration: '1 Month', amount: 120, status: 'Validated', startDate: '2024-05-01', endDate: '2024-05-31', billingMonth: 'May', uploadedDate: '2024-05-08' },
  { id: 'INV-012', reqId: 'SUB-REQ-0005', subscriptionId: 'SUB-005', toolName: 'Notion Team', duration: '1 Month', amount: 120, status: 'Uploaded', startDate: '2024-06-01', endDate: '2024-06-30', billingMonth: 'June', uploadedDate: '2024-06-10' },

  // Zoom Workplace — SUB-003
  { id: 'INV-013', reqId: '', subscriptionId: 'SUB-003', toolName: 'Zoom Workplace', duration: '1 Month', amount: 150, status: 'Validated', startDate: '2024-03-01', endDate: '2024-03-31', billingMonth: 'March', uploadedDate: '2024-03-12' },
  { id: 'INV-014', reqId: '', subscriptionId: 'SUB-003', toolName: 'Zoom Workplace', duration: '1 Month', amount: 150, status: 'Invoice Pending', startDate: '2024-04-01', endDate: '2024-04-30', billingMonth: 'April', uploadedDate: '' },

  // AWS SageMaker — standalone invoice
  { id: 'INV-004', reqId: 'SUB-REQ-0004', subscriptionId: '', toolName: 'AWS SageMaker', duration: 'Usage Based', amount: 2250, status: 'Invoice Pending', startDate: '2024-04-01', endDate: '2024-04-30', billingMonth: 'April', uploadedDate: '' },
];

// Helper: get invoices for a specific subscription
export const getInvoicesBySubscriptionId = (subscriptionId: string): Invoice[] => {
  return mockInvoices.filter(inv => inv.subscriptionId === subscriptionId);
};

// Helper: get invoices for a specific tool name
export const getInvoicesByToolName = (toolName: string): Invoice[] => {
  return mockInvoices.filter(inv => inv.toolName === toolName);
};
