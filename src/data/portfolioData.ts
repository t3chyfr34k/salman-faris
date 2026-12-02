export type PortfolioProject = {
  slug: string
  title: string
  category: string
  description: string
  status: string
  problem: string
  built: string
  result: string
  tech: string[]
  imagePlaceholder?: boolean
}

export type ResearchSource = {
  type: 'Official Documentation' | 'Community Research' | 'Practical Notes'
  name: string
  url: string
}

export type TroubleshootingArticle = {
  title: string
  errorMessage: string
  category: string
  symptoms: string[]
  causes: string[]
  diagnosticFlow: string[]
  checks: string[]
  solutions: string[]
  verification: string
  escalation: string
  keywords: string[]
  sources: ResearchSource[]
}

export type OperationsRow = {
  date: string
  department: string
  category: string
  received: number
  resolved: number
  resolutionHours: number
  slaBreaches: number
  priority: 'Low' | 'Medium' | 'High'
}

export type WorkflowStage = {
  name: string
  purpose: string
  input: string
  output: string
  responsible: string
  systemData: string
  next: string
}

export const portfolioProjects: PortfolioProject[] = [
  { slug: 'age-gender-pos', title: 'Customer Age-Group & Gender Capture at POS Checkout', category: 'Full-stack feature', description: 'A checkout feature that captures customer age group and gender and saves the values with the invoice.', status: 'Built and tested end to end; UI redesign applied after review', problem: 'The checkout flow had no way to attach customer demographics to a sale.', built: 'Added the capture flow across Angular, the existing invoice API path, and SQL Server. Values are inserted within the invoice transaction so a failed invoice does not leave an orphan record. Traced a null request value back to the Angular payload and fixed the handoff.', result: 'End-to-end save was confirmed. Coverage limits include corporate invoices, offline checkout, and some payment flows. The store-level enable flag was not confirmed end to end.', tech: ['Angular', 'TypeScript', 'ASP.NET Web API', 'C#', 'ADO.NET', 'SQL Server', 'Stored procedures'], imagePlaceholder: true },
  { slug: 'omni-tap-reconciliation', title: 'OMNI-TAP Payment Reconciliation Report', category: 'Reporting & data reconciliation', description: 'Extended a finance report comparing TAP gateway payouts with system payment records and exporting reconciliation details to Excel.', status: 'Dynamic Sheet 3 confirmed; other export changes not fully confirmed', problem: 'Finance needed a readable, per-store view of payments missing on either side of a gateway-to-system comparison.', built: 'Added a TAP-Based / System-Based selector for a dynamic missing-records sheet, restructured the multi-store sheet, and made results appear after Get. Identified and corrected the invoice source used by a stored procedure.', result: 'Sheet 3 was confirmed correct. The remaining export and stored-procedure deployment status were not confirmed.', tech: ['Angular', 'TypeScript', 'SQL Server', 'OUTER APPLY', 'SheetJS', 'ExcelJS'] },
  { slug: 'sku-invoice-report', title: 'SKU Invoice Details Report - Invoice Totals & Live Fix', category: 'Reporting & troubleshooting', description: 'Added invoice totals to a SKU-level report and fixed a live search failure caused by a stored limit of zero.', status: 'Changes confirmed done; merge to a second source not confirmed', problem: 'Users needed invoice-level price and discount beside SKU lines, while live searches were rejected with a zero-day limit.', built: 'Joined invoice header fields into the SKU query, exposed them through the API, and hardened the Angular grid. Fixed the fallback so a stored 0 is treated as missing.', result: 'Invoice totals and the live search fix were confirmed working.', tech: ['SQL Server', 'C#', 'ADO.NET', 'Angular', 'TypeScript', 'Browser DevTools'] },
  { slug: 'brand-store-filter', title: 'Brand-Wise Store Filtering', category: 'Filtering & data modelling', description: 'Introduced a brand-to-store mapping and a Brand selector that filters available stores by brand and country.', status: 'Implemented; final verification status is partial', problem: 'Report users needed to narrow store choices by brand.', built: 'Added a mapping table and parameterised data-access branch, reusing the existing controller, business logic, and data-access layers.', result: 'Store filtering was reported working; the final state and mapping population were not fully confirmed.', tech: ['SQL Server', 'C#', 'Angular', 'TypeScript', 'Parameterised queries'] },
  { slug: 'prepaid-export-fix', title: 'Prepaid Sales Report - Employee Name Export Fix', category: 'Bug fix & Excel export', description: 'Fixed a blank Sales Employee Name column in the Excel export while the on-screen report displayed names.', status: 'Root cause fixed and confirmed; column reorder not confirmed', problem: 'Employee names were missing in the spreadsheet because of a case-sensitive property mismatch.', built: 'Corrected the property mapping from employeename to employeeName in the export data.', result: 'The employee-name values appeared in the export after the fix.', tech: ['Angular', 'TypeScript', 'SheetJS'] },
]

export const troubleshootingArticles: TroubleshootingArticle[] = [
  {
    title: 'DNS resolution failure',
    errorMessage: 'DNS_PROBE_FINISHED_NXDOMAIN',
    category: 'DNS',
    symptoms: ['Browser cannot resolve a domain.', 'Other sites may work while one hostname fails.'],
    causes: ['DNS resolution failure', 'Incorrect DNS configuration', 'Local DNS cache issue', 'Incorrect hosts configuration'],
    diagnosticFlow: ['Browser', 'nslookup', 'Connectivity check', 'DNS configuration', 'DNS cache', 'hosts file', 'External DNS test'],
    checks: ['nslookup example.com', 'ipconfig /all', 'ipconfig /flushdns', 'ping the configured DNS server'],
    solutions: ['Check the active adapter DNS settings.', 'Flush the local cache and retry.', 'Compare results with a trusted external DNS resolver.', 'Review the hosts file only when the environment requires it.'],
    verification: 'Retry DNS resolution and confirm the returned address matches the expected environment.',
    escalation: 'Escalate when multiple clients fail, internal DNS zones are affected, or the authoritative service is unavailable.',
    keywords: ['DNS_PROBE_FINISHED_NXDOMAIN', 'DNS cache', 'nslookup', 'hosts file', 'name resolution'],
    sources: [
      { type: 'Official Documentation', name: 'Microsoft ipconfig documentation', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig' },
      { type: 'Official Documentation', name: 'Microsoft DNS overview', url: 'https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-top' },
      { type: 'Practical Notes', name: 'IETF DNS concepts', url: 'https://www.rfc-editor.org/rfc/rfc1034' },
    ],
  },
  {
    title: 'APIPA address on a network adapter',
    errorMessage: '169.254.x.x',
    category: 'DHCP',
    symptoms: ['The adapter has a 169.254.x.x address.', 'The device cannot reach normal network resources.'],
    causes: ['DHCP server unavailable', 'Physical or wireless connectivity issue', 'VLAN or scope mismatch', 'Adapter configuration problem'],
    diagnosticFlow: ['Check link', 'ipconfig /all', 'Renew lease', 'Test gateway', 'Check DHCP path', 'Review scope'],
    checks: ['ipconfig /all', 'ipconfig /release', 'ipconfig /renew', 'ping the default gateway'],
    solutions: ['Confirm the connection and switch or access-point path.', 'Renew the lease after connectivity is restored.', 'Check the DHCP scope and VLAN assignment with the network owner.'],
    verification: 'Confirm the adapter receives an expected address, gateway, DNS servers, and can reach a known internal endpoint.',
    escalation: 'Escalate when multiple devices are affected or the DHCP service, VLAN, or network equipment requires access.',
    keywords: ['169.254', 'APIPA', 'DHCP', 'ipconfig /renew', 'network connectivity'],
    sources: [
      { type: 'Official Documentation', name: 'Microsoft APIPA overview', url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/automatic-tcpip-addressing-without-dhcp' },
      { type: 'Official Documentation', name: 'Microsoft ipconfig documentation', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig' },
    ],
  },
  {
    title: 'Connection refused',
    errorMessage: 'connection refused',
    category: 'APIs',
    symptoms: ['A client reaches the host but the target connection is rejected.', 'A local API or database port does not accept connections.'],
    causes: ['Service is stopped', 'Incorrect port or bind address', 'Firewall rule', 'Application is listening on another interface'],
    diagnosticFlow: ['Confirm host', 'Confirm port', 'Check listener', 'Check service state', 'Review firewall', 'Retry'],
    checks: ['Test the expected host and port.', 'Review the application or service status.', 'Inspect the listening sockets on the host.'],
    solutions: ['Start the intended service only when authorized.', 'Correct the client endpoint or port.', 'Review firewall and bind configuration for the environment.'],
    verification: 'Repeat the connection test and confirm the application-level response, not just an open socket.',
    escalation: 'Escalate when the service is managed by another team or the issue involves production firewall policy.',
    keywords: ['connection refused', 'port', 'listener', 'API', 'firewall'],
    sources: [
      { type: 'Official Documentation', name: 'MDN HTTP status documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status' },
      { type: 'Official Documentation', name: 'Python socket documentation', url: 'https://docs.python.org/3/library/socket.html' },
    ],
  },
]

export const operationsRows: OperationsRow[] = [
  { date: '2026-01-05', department: 'IT Support', category: 'Access', received: 18, resolved: 16, resolutionHours: 4.2, slaBreaches: 1, priority: 'Medium' },
  { date: '2026-01-12', department: 'Network', category: 'Connectivity', received: 24, resolved: 21, resolutionHours: 6.1, slaBreaches: 2, priority: 'High' },
  { date: '2026-01-19', department: 'Applications', category: 'API', received: 15, resolved: 14, resolutionHours: 3.8, slaBreaches: 0, priority: 'Low' },
  { date: '2026-01-26', department: 'IT Support', category: 'Hardware', received: 21, resolved: 19, resolutionHours: 5.4, slaBreaches: 1, priority: 'Medium' },
  { date: '2026-02-02', department: 'Network', category: 'DNS', received: 27, resolved: 22, resolutionHours: 7.2, slaBreaches: 3, priority: 'High' },
  { date: '2026-02-09', department: 'Applications', category: 'Database', received: 17, resolved: 16, resolutionHours: 4.1, slaBreaches: 1, priority: 'Medium' },
]

export const workflowStages: WorkflowStage[] = [
  { name: 'Customer', purpose: 'Initiates a purchase request.', input: 'Product or service need', output: 'Purchase request', responsible: 'Customer / sales channel', systemData: 'Customer and request context', next: 'Sales Order' },
  { name: 'Sales Order', purpose: 'Creates and validates the commercial request.', input: 'Customer purchase request', output: 'Sales order document', responsible: 'Sales function', systemData: 'Customer, material, price, and requested date', next: 'Availability Check' },
  { name: 'Availability Check', purpose: 'Checks whether requested items can be fulfilled.', input: 'Sales order requirements', output: 'Confirmed or adjusted availability', responsible: 'Planning / inventory function', systemData: 'Stock, supply, and delivery data', next: 'Delivery' },
  { name: 'Delivery', purpose: 'Coordinates fulfillment and shipment preparation.', input: 'Confirmed demand', output: 'Outbound delivery document', responsible: 'Warehouse / logistics', systemData: 'Delivery, handling, and shipping data', next: 'Goods Issue' },
  { name: 'Goods Issue', purpose: 'Records that goods have left the supplying location.', input: 'Prepared outbound delivery', output: 'Goods movement record', responsible: 'Warehouse function', systemData: 'Inventory movement and posting data', next: 'Billing' },
  { name: 'Billing', purpose: 'Creates the customer invoice from the fulfilled process.', input: 'Delivery and pricing data', output: 'Billing document', responsible: 'Billing function', systemData: 'Invoice, tax, and customer data', next: 'Accounting' },
  { name: 'Accounting', purpose: 'Records the financial impact of the transaction.', input: 'Billing document', output: 'Financial accounting entry', responsible: 'Finance function', systemData: 'Receivables and ledger data', next: 'Payment' },
  { name: 'Payment', purpose: 'Closes the receivable when payment is received and matched.', input: 'Customer payment', output: 'Cleared receivable', responsible: 'Finance / collections', systemData: 'Bank, clearing, and receivables data', next: 'Complete' },
]

