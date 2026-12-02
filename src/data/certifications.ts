export interface Certification { title: string; issuer: string; date: string; url?: string }

// Add a `url` to any entry once you have a genuine verification link.
export const certifications: Certification[] = [
  { title: 'Ethical Hacking', issuer: 'Tutedude', date: 'September 2026' },
  { title: 'Cyber Security', issuer: 'SkillCraft Technology', date: 'July 2025' },
]
