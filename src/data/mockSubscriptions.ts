export interface Subscription {
  id: string;
  reqId: string;
  toolName: string;
  owner: string;
  team: string;
  startDate: string;
  endDate: string;
  expiryDate: string;
  cost: number;
  billingFrequency: 'Monthly' | 'Yearly';
  status: 'Active' | 'Closed' | 'Expiring Soon' | 'Expired' | 'Terminated';
}

export interface Renewal {
  id: string;
  toolName: string;
  owner: string;
  team: string;
  endDate: string;
  daysLeft: number;
  cost: number;
  billingFrequency: 'Monthly' | 'Yearly';
  status: 'Active' | 'Expiring Soon' | 'Expired';
}

export const mockSubscriptions: Subscription[] = [
  {
    id: 'SUB-001',
    reqId: 'SUB-REQ-0001',
    toolName: 'Figma Organization',
    owner: 'Sarah Al-Maktoum',
    team: 'Experience Design',
    startDate: '2023-01-15',
    endDate: '2024-01-15',
    expiryDate: '2024-01-15',
    cost: 4320,
    billingFrequency: 'Yearly',
    status: 'Active'
  },
  {
    id: 'SUB-002',
    reqId: 'SUB-REQ-0003',
    toolName: 'Slack Enterprise Grid',
    owner: 'Tariq Al-Mansoor',
    team: 'DDAIS Level',
    startDate: '2023-06-01',
    endDate: '2024-06-01',
    expiryDate: '2024-06-01',
    cost: 27000,
    billingFrequency: 'Yearly',
    status: 'Active'
  },
  {
    id: 'SUB-003',
    reqId: '',
    toolName: 'Zoom Workplace',
    owner: 'Amira Fakhoury',
    team: 'DDAIS Level',
    startDate: '2023-03-10',
    endDate: '2024-03-10',
    expiryDate: '2024-03-10',
    cost: 1800,
    billingFrequency: 'Monthly',
    status: 'Expiring Soon'
  },
  {
    id: 'SUB-004',
    reqId: 'SUB-REQ-0002',
    toolName: 'GitHub Copilot',
    owner: 'Ravi Krishnan',
    team: 'AI Tech & Delivery',
    startDate: '2023-02-15',
    endDate: '2024-02-15',
    expiryDate: '2024-02-15',
    cost: 11700,
    billingFrequency: 'Yearly',
    status: 'Active'
  },
  {
    id: 'SUB-005',
    reqId: 'SUB-REQ-0005',
    toolName: 'Notion Team',
    owner: 'Ahmed El-Sayed',
    team: 'Product Management',
    startDate: '2023-05-20',
    endDate: '2024-05-20',
    expiryDate: '2024-05-20',
    cost: 1440,
    billingFrequency: 'Monthly',
    status: 'Active'
  },
  {
    id: 'SUB-006',
    reqId: '',
    toolName: 'Lucidchart Team',
    owner: 'Fatima Zayed',
    team: 'Experience Design',
    startDate: '2022-03-01',
    endDate: '2023-03-01',
    expiryDate: '2023-03-01',
    cost: 1200,
    billingFrequency: 'Yearly',
    status: 'Expired'
  },
  {
    id: 'SUB-007',
    reqId: '',
    toolName: 'Typeform Professional',
    owner: 'Tariq Al-Mansoor',
    team: 'DDAIS Level',
    startDate: '2022-11-15',
    endDate: '2023-11-15',
    expiryDate: '2023-11-15',
    cost: 840,
    billingFrequency: 'Yearly',
    status: 'Terminated'
  },
  {
    id: 'SUB-008',
    reqId: '',
    toolName: 'Notion Team',
    owner: 'Priya Sharma',
    team: 'Product Management',
    startDate: '2024-01-01',
    endDate: '2025-01-01',
    expiryDate: '2025-01-01',
    cost: 1440,
    billingFrequency: 'Monthly',
    status: 'Active'
  },
  {
    id: 'SUB-009',
    reqId: '',
    toolName: 'Figma Professional',
    owner: 'Priya Sharma',
    team: 'Product Management',
    startDate: '2024-03-01',
    endDate: '2025-03-01',
    expiryDate: '2025-03-01',
    cost: 1200,
    billingFrequency: 'Yearly',
    status: 'Active'
  },
  {
    id: 'SUB-010',
    reqId: '',
    toolName: 'Loom Enterprise',
    owner: 'Priya Sharma',
    team: 'Product Management',
    startDate: '2023-06-01',
    endDate: '2024-06-01',
    expiryDate: '2024-06-01',
    cost: 600,
    billingFrequency: 'Monthly',
    status: 'Expired'
  },
  {
    id: 'SUB-011',
    reqId: '',
    toolName: 'Miro Business',
    owner: 'Priya Sharma',
    team: 'Product Management',
    startDate: '2022-09-01',
    endDate: '2023-09-01',
    expiryDate: '2023-09-01',
    cost: 840,
    billingFrequency: 'Yearly',
    status: 'Terminated'
  },
  {
    id: 'SUB-012',
    reqId: '',
    toolName: 'Zoom Workplace',
    owner: 'Priya Sharma',
    team: 'Product Management',
    startDate: '2024-04-01',
    endDate: '2024-07-01',
    expiryDate: '2024-07-01',
    cost: 360,
    billingFrequency: 'Monthly',
    status: 'Expiring Soon'
  }
];

export const mockRenewals: Renewal[] = [
  {
    id: 'REN-001',
    toolName: 'Datadog Pro',
    owner: 'Dr. Arun Mehta',
    team: 'Data Engineering',
    endDate: '2024-05-15',
    daysLeft: 5,
    cost: 8280,
    billingFrequency: 'Yearly',
    status: 'Expiring Soon'
  },
  {
    id: 'REN-002',
    toolName: 'Postman Enterprise',
    owner: 'Noor Hassan',
    team: 'Experience Design',
    endDate: '2024-05-22',
    daysLeft: 12,
    cost: 6480,
    billingFrequency: 'Yearly',
    status: 'Expiring Soon'
  },
  {
    id: 'REN-003',
    toolName: 'Miro Business',
    owner: 'Sanjay Gupta',
    team: 'Strategy & Transformation',
    endDate: '2024-04-10',
    daysLeft: -42,
    cost: 4200,
    billingFrequency: 'Yearly',
    status: 'Expired'
  }
];
