export type SkillGroup = {
  title: string
  description: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  { title: 'Backend & APIs', description: 'Building and maintaining application services and internal REST endpoints.', items: ['C#', '.NET', 'ASP.NET Web API', 'REST APIs', 'ADO.NET', 'Parameterised queries', 'Postman'] },
  { title: 'Database & reporting', description: 'Working with relational data, stored procedures, reports, and exports.', items: ['SQL Server', 'T-SQL', 'Stored procedures', 'Joins', 'OUTER APPLY', 'SSMS', 'MySQL', 'MongoDB', 'Excel exports', 'SheetJS', 'ExcelJS'] },
  { title: 'Frontend', description: 'Implementing and troubleshooting user-facing application features.', items: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Browser DevTools'] },
  { title: 'Data & Python', description: 'Academic and analysis tools from the AI and Data Science degree.', items: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Tableau', 'Excel', 'Django', 'Flask'] },
  { title: 'Cloud & developer tools', description: 'Tools and foundational cloud services used in learning and development.', items: ['AWS IAM', 'AWS EC2', 'AWS S3', 'AWS CloudShell', 'Boto3', 'Git', 'SSMS', 'Postman'] },
  { title: 'Languages', description: 'Languages spoken.', items: ['Tamil', 'English', 'Malayalam', 'Japanese'] },
]
