export const site = {
  name: 'Marri Kushwanth',
  email: 'marrikushwanth@gmail.com',
  phone: '+91 8919788176',
  phoneHref: 'tel:+918919788176',
  location: 'Karimnagar, Telangana, India',
  github: 'https://github.com/marrikushwanth',
  githubUser: 'marrikushwanth',
  linkedin: 'https://www.linkedin.com/in/marrikushwanth/',
  resume: '/Marri_Kushwanth_Resume.pdf',
} as const

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'cybersecurity', label: 'Security' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const

export const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
