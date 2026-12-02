export interface Experience {
  company: string; role: string; period: string; type: string; points: string[]
}

export const experience: Experience[] = [
  {
    company: 'LeMiCi IQ Pvt. Ltd.',
    role: 'Full Stack Intern',
    period: 'January 2026 – Present',
    type: 'Remote',
    points: [
      'Engineered 3 enterprise web applications using SharePoint, SPFx and Microsoft Power Automate, supporting operations for 100+ employees and reducing workflow processing time by approximately 60%.',
      'Optimized 8+ workflow automations for attendance, approvals, notifications and employee management, reducing manual effort by approximately 60%.',
      'Moved from a 3-month unpaid internship to a paid internship based on consistent performance and project contributions.',
    ],
  },
]
