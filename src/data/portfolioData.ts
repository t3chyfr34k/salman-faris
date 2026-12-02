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
  { slug: 'age-gender-pos', title: 'Customer Age-Group & Gender Capture at POS Checkout', category: 'Full-stack feature', description: 'A checkout feature that captures customer age group and gender and saves the values with the invoice.', status: 'Built and tested end to end; UI redesign applied after review', problem: 'The checkout flow had no way to attach customer demographics to a sale.', built: 'Added the capture flow across Angular, the existing invoice API path, and SQL Server. Values are inserted within the invoice transaction so a failed invoice does not leave an orphan record. Traced a null request value back to the Angular payload and fixed the handoff.', result: 'End-to-end save was confirmed. Coverage limits include corporate invoices, offline checkout, and some payment flows. The store-level enable flag was not confirmed end to end.', tech: ['Angular', 'TypeScript', 'ASP.NET Web API', 'C#', 'ADO.NET', 'SQL Server', 'Stored procedures'] },
  { slug: 'omni-tap-reconciliation', title: 'OMNI-TAP Payment Reconciliation Report', category: 'Reporting & data reconciliation', description: 'Extended a finance report comparing TAP gateway payouts with system payment records and exporting reconciliation details to Excel.', status: 'Dynamic Sheet 3 confirmed; other export changes not fully confirmed', problem: 'Finance needed a readable, per-store view of payments missing on either side of a gateway-to-system comparison.', built: 'Added a TAP-Based / System-Based selector for a dynamic missing-records sheet, restructured the multi-store sheet, and made results appear after Get. Identified and corrected the invoice source used by a stored procedure.', result: 'Sheet 3 was confirmed correct. The remaining export and stored-procedure deployment status were not confirmed.', tech: ['Angular', 'TypeScript', 'SQL Server', 'OUTER APPLY', 'SheetJS', 'ExcelJS'] },
  { slug: 'sku-invoice-report', title: 'SKU Invoice Details Report - Invoice Totals & Live Fix', category: 'Reporting & troubleshooting', description: 'Added invoice totals to a SKU-level report and fixed a live search failure caused by a stored limit of zero.', status: 'Changes confirmed done; merge to a second source not confirmed', problem: 'Users needed invoice-level price and discount beside SKU lines, while live searches were rejected with a zero-day limit.', built: 'Joined invoice header fields into the SKU query, exposed them through the API, and hardened the Angular grid. Fixed the fallback so a stored 0 is treated as missing.', result: 'Invoice totals and the live search fix were confirmed working.', tech: ['SQL Server', 'C#', 'ADO.NET', 'Angular', 'TypeScript', 'Browser DevTools'] },
  { slug: 'brand-store-filter', title: 'Brand-Wise Store Filtering', category: 'Filtering & data modelling', description: 'Introduced a brand-to-store mapping and a Brand selector that filters available stores by brand and country.', status: 'Implemented; final verification status is partial', problem: 'Report users needed to narrow store choices by brand.', built: 'Added a mapping table and parameterised data-access branch, reusing the existing controller, business logic, and data-access layers.', result: 'Store filtering was reported working; the final state and mapping population were not fully confirmed.', tech: ['SQL Server', 'C#', 'Angular', 'TypeScript', 'Parameterised queries'] },
  { slug: 'prepaid-export-fix', title: 'Prepaid Sales Report - Employee Name Export Fix', category: 'Bug fix & Excel export', description: 'Fixed a blank Sales Employee Name column in the Excel export while the on-screen report displayed names.', status: 'Root cause fixed and confirmed; column reorder not confirmed', problem: 'Employee names were missing in the spreadsheet because of a case-sensitive property mismatch.', built: 'Corrected the property mapping from employeename to employeeName in the export data.', result: 'The employee-name values appeared in the export after the fix.', tech: ['Angular', 'TypeScript', 'SheetJS'] },
]
