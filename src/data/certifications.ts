export type Certification = {
  name: string
  issuer: string
  year: string
  href?: string
}

export const certifications: Certification[] = [
  { name: 'Python Course', issuer: 'PREPINSTA', year: '' },
  { name: 'AWS Educate: Introduction to Cloud 101', issuer: 'Amazon Web Services', year: '2024' },
  { name: 'Gen AI Study Jams', issuer: 'Google Developer Student Clubs', year: '' },
]
