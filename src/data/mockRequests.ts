export interface RequestUser {
  name: string;
  email: string;
  department: string;
}

export interface ApprovalStep {
  status: 'Approved' | 'Rejected' | 'Awaiting action' | 'Your action needed' | 'Future';
  actorName?: string;
  actionDate?: string;
  comment?: string;
  rejectionReason?: string;
  costType?: 'Fixed' | 'Dynamic';
  costAmount?: number;
  pmoCard?: string;
  moneyLoadedConfirmed?: boolean;
  activationDate?: string;
}

export interface ApprovalWorkflow {
  step1: ApprovalStep;
  step2: ApprovalStep;
  step3: ApprovalStep;
  step4: ApprovalStep;
  step5: ApprovalStep;
}

export interface DetailedRequest {
  id: string;
  toolName: string;
  requesterName: string;
  department: string;
  licenses: number;
  costPerLicense: number;
  totalCostUSD: number;
  totalCostAED: number;
  priority: 'High' | 'Medium' | 'Low';
  status:
    | 'Pending - BU Lead'
    | 'Pending - Subscription Manager'
    | 'Pending - Finance'
    | 'Pending - Activation'
    | 'Active'
    | 'Rejected - BU Lead'
    | 'Rejected - SM'
    | 'Rejected - Finance';
  requestedDate: string;
  businessJustification: string;
  approver: string;
  slaStatus: 'Approved' | 'Pending' | 'Breached';
  slaResponsible?: 'Subscription Manager' | 'BU Lead' | 'Finance Manager';

  // Detailed info
  type: string;
  usageType: string;
  projectCode: string;
  purpose: string;
  justification: string;
  expectedROI: string;
  licenseUsers: RequestUser[];
  requesterEmail: string;
  costType?: 'Fixed' | 'Dynamic';
  pmoCard?: string;
  
  approvalWorkflow: ApprovalWorkflow;
}

export const mockRequests: DetailedRequest[] = [
  {
    id: 'SUB-REQ-0001',
    toolName: 'Figma Organization',
    requesterName: 'Sarah Al-Maktoum',
    department: 'Experience Design',
    licenses: 8,
    costPerLicense: 45,
    totalCostUSD: 360,
    totalCostAED: 1322.28,
    priority: 'High',
    status: 'Pending - BU Lead',
    slaStatus: 'Pending',
    slaResponsible: 'BU Lead',
    requestedDate: '2026-04-21',
    businessJustification: 'Required for design collaboration across product and engineering teams to standardize the component library.',
    approver: 'Lakshit Bhutani',
    type: 'Non-AI',
    usageType: 'New Subscription',
    projectCode: 'PRJ-DSGN-Q2',
    purpose: 'Standardizing design system across product teams.',
    justification: 'Current disparate tools are causing massive handoff delays. Moving to Figma Org will save 10hrs/week per designer.',
    expectedROI: '150% in efficiency gains',
    licenseUsers: [
      { name: 'Sarah Al-Maktoum', email: 'sarah@company.com', department: 'Experience Design' },
      { name: 'Aisha Patel', email: 'aisha@company.com', department: 'Experience Design' }
    ],
    requesterEmail: 'sarah@company.com',
    approvalWorkflow: {
      step1: { status: 'Approved', actorName: 'Sarah Al-Maktoum', actionDate: '2026-04-21 09:30' },
      step2: { status: 'Your action needed', actorName: 'Awaiting' },
      step3: { status: 'Future', actorName: 'Awaiting' },
      step4: { status: 'Future', actorName: 'Awaiting' },
      step5: { status: 'Future', actorName: 'Awaiting' }
    }
  },
  {
    id: 'SUB-REQ-0002',
    toolName: 'GitHub Copilot Enterprise',
    requesterName: 'Ravi Krishnan',
    department: 'AI Tech & Delivery',
    licenses: 25,
    costPerLicense: 39,
    totalCostUSD: 975,
    totalCostAED: 3581.18,
    priority: 'High',
    status: 'Pending - Subscription Manager',
    slaStatus: 'Pending',
    slaResponsible: 'Subscription Manager',
    requestedDate: '2026-04-20',
    businessJustification: 'Improving developer productivity by 30% based on pilot results. Critical for Q3 delivery timelines.',
    approver: 'Dhruket Patel',
    type: 'AI',
    usageType: 'Upgrade',
    projectCode: 'PRJ-ENG-AI',
    purpose: 'Accelerate code development for the core backend team.',
    justification: 'Pilot test showed a 30% reduction in boilerplate coding time.',
    expectedROI: '200% based on developer hours saved',
    licenseUsers: [
      { name: 'Ravi Krishnan', email: 'ravi@company.com', department: 'AI Tech & Delivery' }
    ],
    requesterEmail: 'ravi@company.com',
    approvalWorkflow: {
      step1: { status: 'Approved', actorName: 'Ravi Krishnan', actionDate: '2026-04-20 10:15' },
      step2: { status: 'Approved', actorName: 'Lakshit Bhutani', actionDate: '2026-04-20 14:00', comment: 'Approved for tech team booster.' },
      step3: { status: 'Your action needed', actorName: 'Awaiting' },
      step4: { status: 'Future', actorName: 'Awaiting' },
      step5: { status: 'Future', actorName: 'Awaiting' }
    }
  },
  {
    id: 'SUB-REQ-0003',
    toolName: 'Jira Premium',
    requesterName: 'Omar Hussain',
    department: 'AI Project Management',
    licenses: 40,
    costPerLicense: 16,
    totalCostUSD: 640,
    totalCostAED: 2350.72,
    priority: 'High',
    status: 'Pending - Finance',
    slaStatus: 'Pending',
    slaResponsible: 'Finance Manager',
    requestedDate: '2026-04-21',
    businessJustification: 'Needed for sprint tracking and backlog management across 6 cross-functional squads.',
    approver: 'Finance Lead',
    type: 'Non-AI',
    usageType: 'New Subscription',
    projectCode: 'PRJ-PROD-MGMT',
    purpose: 'Advanced roadmapping and dependency tracking.',
    justification: 'Current standard tier lacks capacity planning which is causing sprint spillover.',
    expectedROI: '180% via improved delivery predictability',
    licenseUsers: [
      { name: 'Omar Hussain', email: 'omar@company.com', department: 'AI Project Management' }
    ],
    requesterEmail: 'omar@company.com',
    costType: 'Fixed',
    pmoCard: 'Pemo Card ending *8821',
    approvalWorkflow: {
      step1: { status: 'Approved', actorName: 'Omar Hussain', actionDate: '2026-04-21 08:00' },
      step2: { status: 'Approved', actorName: 'Lakshit Bhutani', actionDate: '2026-04-21 11:30', comment: 'Essential for cross-functional sprint management.' },
      step3: { status: 'Approved', actorName: 'Dhruket Patel', actionDate: '2026-04-21 15:45', costType: 'Fixed', costAmount: 640, pmoCard: 'Pemo Card ending *8821' },
      step4: { status: 'Your action needed', actorName: 'Awaiting' },
      step5: { status: 'Future', actorName: 'Awaiting' }
    }
  },
  {
    id: 'SUB-REQ-0004',
    toolName: 'Power Automate Premium',
    requesterName: 'Fatima Zahra',
    department: 'Low Code & Copilot Solutions',
    licenses: 15,
    costPerLicense: 40,
    totalCostUSD: 600,
    totalCostAED: 2203.80,
    priority: 'Medium',
    status: 'Pending - Activation',
    slaStatus: 'Approved',
    requestedDate: '2026-04-19',
    businessJustification: 'Automation of internal workflows — invoice processing and leave approval flows.',
    approver: 'Dhruket Patel',
    type: 'Non-AI',
    usageType: 'Upgrade',
    projectCode: 'PRJ-AUTO-01',
    purpose: 'Automate repetitive manual processes.',
    justification: 'Manual workflows take 12 hours/week. Automation will save 80% of that.',
    expectedROI: '220% in labor savings',
    licenseUsers: [],
    requesterEmail: 'fatima@company.com',
    costType: 'Dynamic',
    pmoCard: 'Pemo Card ending *4491',
    approvalWorkflow: {
      step1: { status: 'Approved', actorName: 'Fatima Zahra', actionDate: '2026-04-19 13:00' },
      step2: { status: 'Approved', actorName: 'Lakshit Bhutani', actionDate: '2026-04-19 16:30', comment: 'Highly support low-code efficiency projects.' },
      step3: { status: 'Approved', actorName: 'Dhruket Patel', actionDate: '2026-04-20 10:00', costType: 'Dynamic', costAmount: 600, pmoCard: 'Pemo Card ending *4491' },
      step4: { status: 'Approved', actorName: 'Finance Lead', actionDate: '2026-04-20 15:00', moneyLoadedConfirmed: true },
      step5: { status: 'Your action needed', actorName: 'Awaiting' }
    }
  },
  {
    id: 'SUB-REQ-0005',
    toolName: 'Miro Business',
    requesterName: 'Priya Sharma',
    department: 'Strategy & Transformation',
    licenses: 10,
    costPerLicense: 20,
    totalCostUSD: 200,
    totalCostAED: 734.60,
    priority: 'Low',
    status: 'Active',
    slaStatus: 'Approved',
    requestedDate: '2026-04-18',
    businessJustification: 'Required for workshop facilitation and strategic planning sessions with stakeholders.',
    approver: 'BU Lead',
    type: 'Non-AI',
    usageType: 'New Subscription',
    projectCode: 'PRJ-STRAT-WS',
    purpose: 'Collaborative whiteboarding for strategy workshops.',
    justification: 'Currently using free tier which has limited boards and no admin controls.',
    expectedROI: 'Qualitative — better stakeholder alignment',
    licenseUsers: [],
    requesterEmail: 'priya@company.com',
    costType: 'Fixed',
    pmoCard: 'Pemo Card ending *8821',
    approvalWorkflow: {
      step1: { status: 'Approved', actorName: 'Priya Sharma', actionDate: '2026-04-18 10:00' },
      step2: { status: 'Approved', actorName: 'Lakshit Bhutani', actionDate: '2026-04-18 14:00', comment: 'Strategy whiteboard standard.' },
      step3: { status: 'Approved', actorName: 'Dhruket Patel', actionDate: '2026-04-18 16:30', costType: 'Fixed', costAmount: 200, pmoCard: 'Pemo Card ending *8821' },
      step4: { status: 'Approved', actorName: 'Finance Lead', actionDate: '2026-04-19 11:00', moneyLoadedConfirmed: true },
      step5: { status: 'Approved', actorName: 'Dhruket Patel', actionDate: '2026-04-19 14:30', activationDate: '2026-04-19' }
    }
  },
  {
    id: 'SUB-REQ-0006',
    toolName: 'Midjourney Pro',
    requesterName: 'Sarah Al-Maktoum',
    department: 'Experience Design',
    licenses: 2,
    costPerLicense: 60,
    totalCostUSD: 120,
    totalCostAED: 440.40,
    priority: 'Low',
    status: 'Pending - Subscription Manager',
    slaStatus: 'Pending',
    slaResponsible: 'Subscription Manager',
    requestedDate: '2026-04-22',
    businessJustification: 'Generative AI tools for rapid moodboarding and design brainstorming.',
    approver: 'Dhruket Patel',
    type: 'AI',
    usageType: 'New Subscription',
    projectCode: 'PRJ-DSGN-MID',
    purpose: 'Generative moodboard creation.',
    justification: 'Speeds up early brainstorming sessions by 40%.',
    expectedROI: 'High productivity gains',
    licenseUsers: [],
    requesterEmail: 'sarah@company.com',
    approvalWorkflow: {
      step1: { status: 'Approved', actorName: 'Sarah Al-Maktoum', actionDate: '2026-04-22 09:00' },
      step2: { status: 'Approved', actorName: 'Lakshit Bhutani', actionDate: '2026-04-22 13:00', comment: 'AI exploration is strategic.' },
      step3: { status: 'Your action needed', actorName: 'Awaiting' },
      step4: { status: 'Future', actorName: 'Awaiting' },
      step5: { status: 'Future', actorName: 'Awaiting' }
    }
  },
  {
    id: 'SUB-REQ-0007',
    toolName: 'Snyk Developer',
    requesterName: 'Ravi Krishnan',
    department: 'AI Tech & Delivery',
    licenses: 10,
    costPerLicense: 50,
    totalCostUSD: 500,
    totalCostAED: 1835.00,
    priority: 'High',
    status: 'Pending - Subscription Manager',
    slaStatus: 'Pending',
    slaResponsible: 'Subscription Manager',
    requestedDate: '2026-04-22',
    businessJustification: 'Security vulnerability scanner integration for package dependencies.',
    approver: 'Dhruket Patel',
    type: 'Non-AI',
    usageType: 'New Subscription',
    projectCode: 'PRJ-ENG-AI',
    purpose: 'Automate security scans in CI/CD pipeline.',
    justification: 'Prevents insecure code snippets from being committed early.',
    expectedROI: 'Critical compliance risk reduction',
    licenseUsers: [],
    requesterEmail: 'ravi@company.com',
    approvalWorkflow: {
      step1: { status: 'Approved', actorName: 'Ravi Krishnan', actionDate: '2026-04-22 10:00' },
      step2: { status: 'Approved', actorName: 'Lakshit Bhutani', actionDate: '2026-04-22 14:15', comment: 'Critical for deployment compliance.' },
      step3: { status: 'Your action needed', actorName: 'Awaiting' },
      step4: { status: 'Future', actorName: 'Awaiting' },
      step5: { status: 'Future', actorName: 'Awaiting' }
    }
  },
  {
    id: 'SUB-REQ-0008',
    toolName: 'Salesforce Enterprise',
    requesterName: 'Michael Chang',
    department: 'Sales & Growth',
    licenses: 15,
    costPerLicense: 150,
    totalCostUSD: 2250,
    totalCostAED: 8257.50,
    priority: 'High',
    status: 'Pending - Finance',
    slaStatus: 'Approved',
    slaResponsible: 'Finance Manager',
    requestedDate: '2026-04-15',
    businessJustification: 'Standardizing client CRM and lead pipeline management.',
    approver: 'Finance Lead',
    type: 'Non-AI',
    usageType: 'New Subscription',
    projectCode: 'PRJ-SALES-CRM',
    purpose: 'Standardize client data tracking.',
    justification: 'Unifies client history, leads, and invoicing triggers.',
    expectedROI: '15% increase in pipeline conversion',
    licenseUsers: [],
    requesterEmail: 'michael@company.com',
    costType: 'Fixed',
    pmoCard: 'Pemo Card ending *4491',
    approvalWorkflow: {
      step1: { status: 'Approved', actorName: 'Michael Chang', actionDate: '2026-04-15 09:00' },
      step2: { status: 'Approved', actorName: 'Lakshit Bhutani', actionDate: '2026-04-15 13:00', comment: 'Standard CRM upgrade for sales.' },
      step3: { status: 'Approved', actorName: 'Dhruket Patel', actionDate: '2026-04-16 11:00', costType: 'Fixed', costAmount: 2250, pmoCard: 'Pemo Card ending *4491' },
      step4: { status: 'Your action needed', actorName: 'Awaiting' },
      step5: { status: 'Future', actorName: 'Awaiting' }
    }
  }
];
