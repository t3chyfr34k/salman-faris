export type SkillGroup = {
  title: string
  description: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  { title: 'Backend & APIs', description: 'Building and maintaining application services and internal REST endpoints.', items: ['C#', '.NET', 'ASP.NET Web API', 'REST APIs', 'ADO.NET', 'Parameterised queries'] },
  { title: 'Database & reporting', description: 'Working with relational data, stored procedures, reports, and exports.', items: ['SQL Server', 'T-SQL', 'Stored procedures', 'Joins', 'OUTER APPLY', 'MySQL', 'MongoDB', 'Excel exports', 'SheetJS', 'ExcelJS'] },
  { title: 'Frontend', description: 'Implementing and troubleshooting user-facing application features.', items: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Browser DevTools'] },
  { title: 'Data, Python & AI', description: 'Academic and analysis tools from the AI and Data Science degree.', items: ['Prompt Engineering', 'Python', 'Pandas', 'NumPy', 'Matplotlib', 'Tableau', 'Excel', 'Django', 'Flask'] },
  { title: 'Developer Tools', description: 'Tools used for database management, API testing, and source control.', items: ['SSMS', 'Postman', 'Git'] },
  { title: 'Languages', description: 'Languages spoken.', items: ['Tamil', 'English'] },
]
