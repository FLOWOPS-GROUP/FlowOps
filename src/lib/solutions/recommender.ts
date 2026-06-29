export interface Recommendation {
  services: string[];
  rationale: string;
  packageHint?: string;
}

const INDUSTRY_KEYWORDS: Record<string, string[]> = {
  Pharmacy: ["pharmacy","pharmacies","drug store","chemist","medicine","prescription","pharmaceutical","pharma"],
  Wholesaler: ["wholesale","wholesaler","distributor","distribution","bulk","supply chain","wholesale distribution"],
  "Retail Shop": ["retail","shop","store","boutique","pos","point of sale","supermarket","grocery","clothing store","fashion store"],
  "Cyber Cafe": ["cyber","cybercafe","internet cafe","printing","scanning","cyber cafe"],
  Startup: ["startup","start-up","founder","mvp","early stage","tech company","saas"],
  SACCO: ["sacco","cooperative","savings","microfinance","credit union","chama","table banking"],
  Manufacturing: ["manufacturing","factory","production","industrial","assembly","fabricator","processor"],
  "Service Business": ["salon","barber","spa","consulting","agency","law firm","clinic","restaurant","hotel","gym","tutor","training"],
  Corporate: ["corporate","enterprise","multinational","large company","holding","group of companies"],
  SME: ["sme","small business","small enterprise","medium business","small company"],
  Agriculture: ["farming","agriculture","farm","agribusiness","crop","livestock","dairy","poultry","horticulture","agronom"],
  Education: ["school","education","academy","university","college","training institute","tutor"],
  Healthcare: ["hospital","healthcare","health center","medical","clinic","doctor","nursing"],
  Logistics: ["logistics","transport","trucking","delivery","shipping","courier","fleet"],
  RealEstate: ["real estate","property","realty","housing","construction","contractor","builder"],
  Hospitality: ["hospitality","tourism","travel","tour","hotel","lodge","resort"],
  "Non-Profit": ["ngo","non-profit","nonprofit","charity","foundation","community organization"],
};

const SERVICE_CATALOG = {
  customSoftware: "Custom Software Development",
  businessWebsite: "Business Website",
  webApplication: "Web Application",
  processAutomation: "Process Automation",
  aiAutomation: "AI Automation",
  cloudSolutions: "Cloud Solutions",
  dataAnalytics: "Data Analytics & BI",
  systemIntegration: "System Integration",
  itConsulting: "IT Consulting",
  digitalTransformation: "Digital Transformation",
  inventorySystem: "Inventory Management System",
  crm: "CRM System",
  customerPortal: "Customer Portal",
  reportingDashboard: "Reporting & Analytics Dashboard",
  erp: "Custom ERP / Business Management System",
  mobileApp: "Mobile Application",
};

export function detectIndustry(text: string): string | null {
  const lower = text.toLowerCase();
  let best: { industry: string; hits: number } | null = null;
  for (const [industry, keywords] of Object.entries(INDUSTRY_KEYWORDS)) {
    let hits = 0;
    for (const kw of keywords) if (lower.includes(kw)) hits++;
    if (hits > 0 && (!best || hits > best.hits)) best = { industry, hits };
  }
  return best?.industry ?? null;
}

// Direct single-word fallback for short replies like "farming", "pharmacy"
const DIRECT_INDUSTRY: Record<string, string> = {
  "farming": "Agriculture",
  "farm": "Agriculture",
  "agriculture": "Agriculture",
  "agribusiness": "Agriculture",
  "dairy": "Agriculture",
  "poultry": "Agriculture",
  "pharmacy": "Pharmacy",
  "wholesale": "Wholesaler",
  "retail": "Retail Shop",
  "shop": "Retail Shop",
  "store": "Retail Shop",
  "startup": "Startup",
  "sacco": "SACCO",
  "factory": "Manufacturing",
  "manufacturing": "Manufacturing",
  "salon": "Service Business",
  "restaurant": "Service Business",
  "hotel": "Hospitality",
  "school": "Education",
  "hospital": "Healthcare",
  "clinic": "Healthcare",
  "logistics": "Logistics",
  "transport": "Logistics",
  "construction": "RealEstate",
  "ngo": "Non-Profit",
};

export function detectIndustryFromShortReply(text: string): string | null {
  const lower = text.toLowerCase().trim();
  return DIRECT_INDUSTRY[lower] || null;
}

const INDUSTRY_REC: Record<string, Recommendation> = {
  Pharmacy: {
    services: [SERVICE_CATALOG.inventorySystem, SERVICE_CATALOG.reportingDashboard, SERVICE_CATALOG.businessWebsite],
    rationale: "Pharmacies need tight stock control, expiry tracking, and a credible online presence. A custom inventory system with analytics plus a business website covers the operational and customer-facing layers.",
    packageHint: "Pharmacy Operations Suite",
  },
  Wholesaler: {
    services: [SERVICE_CATALOG.inventorySystem, SERVICE_CATALOG.customerPortal, SERVICE_CATALOG.processAutomation],
    rationale: "Wholesalers win or lose on supplier-customer cycle time. An inventory system with a customer portal and order automation removes friction and surfaces reorder patterns.",
    packageHint: "Wholesale Distribution Suite",
  },
  "Retail Shop": {
    services: [SERVICE_CATALOG.businessWebsite, SERVICE_CATALOG.inventorySystem, SERVICE_CATALOG.crm],
    rationale: "Retailers need visibility across stock and customers. A website brings foot traffic online, an inventory system tracks SKUs, and a CRM keeps loyal buyers engaged.",
  },
  "Cyber Cafe": {
    services: [SERVICE_CATALOG.customSoftware, SERVICE_CATALOG.processAutomation, SERVICE_CATALOG.businessWebsite],
    rationale: "Cyber cafes run on time-based services and high-volume small transactions. A purpose-built management system with print/scan/billing automation plus a simple website is the typical starting point.",
  },
  Startup: {
    services: [SERVICE_CATALOG.businessWebsite, SERVICE_CATALOG.crm, SERVICE_CATALOG.processAutomation],
    rationale: "Early-stage companies need credibility fast - a website, a CRM, and the first round of automation get a startup to revenue quickly.",
  },
  SACCO: {
    services: [SERVICE_CATALOG.erp, SERVICE_CATALOG.crm, SERVICE_CATALOG.dataAnalytics],
    rationale: "SACCOs handle member savings, loans, and reporting. A custom member-management system with analytics keeps regulators happy and members loyal.",
    packageHint: "SACCO Management Suite",
  },
  Manufacturing: {
    services: [SERVICE_CATALOG.erp, SERVICE_CATALOG.processAutomation, SERVICE_CATALOG.dataAnalytics],
    rationale: "Manufacturers deal with multi-stage production. A custom ERP, process automation, and analytics turn the shop floor into a data-driven operation.",
  },
  "Service Business": {
    services: [SERVICE_CATALOG.businessWebsite, SERVICE_CATALOG.crm, SERVICE_CATALOG.aiAutomation],
    rationale: "Service businesses grow on reputation and repeat customers. A website builds trust, a CRM retains customers, and AI automation handles routine bookings and follow-ups.",
  },
  Corporate: {
    services: [SERVICE_CATALOG.digitalTransformation, SERVICE_CATALOG.systemIntegration, SERVICE_CATALOG.itConsulting],
    rationale: "Corporates need orchestrated change across many systems. We lead with digital transformation strategy, integrate existing platforms, and consult at the program level.",
  },
  SME: {
    services: [SERVICE_CATALOG.businessWebsite, SERVICE_CATALOG.processAutomation, SERVICE_CATALOG.cloudSolutions],
    rationale: "SMEs need quick wins. A professional website, a few well-placed automations, and moving key workloads to the cloud free the owner to focus on the business.",
  },
};

const CHALLENGE_FALLBACK = [
  { pattern: /inventory|stock|warehouse/i, services: [SERVICE_CATALOG.inventorySystem, SERVICE_CATALOG.processAutomation], rationale: "Stock visibility and reorder automation typically pay back within weeks in any inventory-led business." },
  { pattern: /website|web\s?site|online presence|landing page/i, services: [SERVICE_CATALOG.businessWebsite, SERVICE_CATALOG.webApplication], rationale: "A credible website is the foundation of modern lead generation. We can ship a polished site in days, not months." },
  { pattern: /customer|crm|loyalty|retention/i, services: [SERVICE_CATALOG.crm, SERVICE_CATALOG.aiAutomation], rationale: "Customer operations benefit from a focused CRM, and AI can automate follow-ups and segmentation." },
  { pattern: /automation|manual|repetitive|paper/i, services: [SERVICE_CATALOG.processAutomation, SERVICE_CATALOG.aiAutomation], rationale: "Process and AI automation are where we see the fastest ROI for repetitive manual work." },
  { pattern: /data|report|analytics|insight|dashboard/i, services: [SERVICE_CATALOG.dataAnalytics, SERVICE_CATALOG.reportingDashboard], rationale: "Better data unlocks better decisions. A reporting dashboard gives you real-time visibility into what matters." },
  { pattern: /cloud|hosting|server|infrastructure/i, services: [SERVICE_CATALOG.cloudSolutions, SERVICE_CATALOG.systemIntegration], rationale: "Cloud migration reduces cost and increases reliability. We'll design a cloud setup that fits your workload." },
  { pattern: /integrat|sync|connect|api/i, services: [SERVICE_CATALOG.systemIntegration, SERVICE_CATALOG.customSoftware], rationale: "When systems don't talk to each other, money leaks. We build integrations that keep data flowing." },
  { pattern: /app|mobile|ios|android/i, services: [SERVICE_CATALOG.mobileApp, SERVICE_CATALOG.webApplication], rationale: "A mobile or web application extends your reach. We design and build apps that customers actually use." },
];

export function recommend(industry: string | null, challenge: string | null): { services: string[]; rationale: string; primaryIndustry: string | null } {
  if (industry && INDUSTRY_REC[industry]) {
    return { ...INDUSTRY_REC[industry], primaryIndustry: industry };
  }
  if (challenge) {
    for (const rule of CHALLENGE_FALLBACK) if (rule.pattern.test(challenge)) return { services: rule.services, rationale: rule.rationale, primaryIndustry: null };
  }
  return {
    services: [SERVICE_CATALOG.itConsulting, SERVICE_CATALOG.businessWebsite, SERVICE_CATALOG.processAutomation],
    rationale: "Without more context, the most reliable starting point is a short IT consulting engagement where we map your operations to the right stack of services.",
    primaryIndustry: null,
  };
}

export function recommendAsString(industry: string | null, challenge: string | null): string {
  return recommend(industry, challenge).services.join(", ");
}
