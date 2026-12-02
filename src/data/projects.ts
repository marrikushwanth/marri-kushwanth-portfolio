export interface Project {
  id: string
  title: string
  summary: string
  details: string[]
  tech: string[]
  features: string[]
  github?: string
  demo?: string
  highlight?: { value: string; label: string }
  /** Optional real screenshot in /public (e.g. '/projects/deims.webp'). Falls back to the overview diagram. */
  image?: string
}

export const projects: Project[] = [
  {
    id: 'deims',
    title: 'Digital Evidence Integrity Management System',
    summary:
      'A secure digital evidence platform that protects evidence through encryption, integrity verification, access control and auditability.',
    details: [
      'Built with Flask and MySQL, with role-based access control, multi-factor authentication, audit logging and chain of custody tracking.',
      'Evidence is encrypted at rest with AES-256, and SHA-256 hashing detects tampering. Integrity is also verified on a blockchain using Solidity smart contracts and Web3.py.',
      'Automated verification workflows compare file, database and blockchain hashes to detect tampering and generate integrity reports.',
    ],
    tech: ['Python', 'Flask', 'MySQL', 'AES-256', 'SHA-256', 'Blockchain', 'Solidity', 'Web3.py'],
    features: [
      'Role-Based Access Control',
      'Multi-Factor Authentication',
      'Audit Logging',
      'Chain of Custody Tracking',
      'AES-256 Encryption',
      'SHA-256 Tamper Detection',
      'Blockchain Integrity Verification',
      'Automated Integrity Reports',
    ],
    github: 'https://github.com/marrikushwanth/Digital-Evidence-Integrity-Management-System-',
  },
  {
    id: 'parkinsons',
    title: "Speech-Based Parkinson's Disease Prediction",
    summary:
      "A deep learning system that analyses speech recordings through multiple spectrogram representations to classify Parkinson's and healthy speech.",
    details: [
      'Uses Mel, CQT and Gammatone spectrograms as inputs to classify Parkinson’s and healthy speech recordings.',
      'Four feature-processing modules (CSRLM, FIEM, ASFM and FFRM) share a MobileNetV3-Small backbone.',
      'Evaluated with five-fold subject-wise cross-validation on 785 recordings from 50 subjects.',
    ],
    tech: ['Python', 'PyTorch', 'Librosa', 'nnAudio', 'Scikit-learn', 'MobileNetV3-Small'],
    features: ['Mel Spectrogram', 'CQT Spectrogram', 'Gammatone Spectrogram', 'CSRLM', 'FIEM', 'ASFM', 'FFRM', 'Shared MobileNetV3-Small Backbone'],
    highlight: { value: '95.80%', label: 'average accuracy · five-fold subject-wise cross-validation · 785 recordings · 50 subjects' },
  },
  {
    id: 'leave',
    title: 'Leave Management System',
    summary:
      'An automated leave approval system that streamlines requests, approvals, email notifications and dynamic leave calculations.',
    details: [
      'Leave requests flow through an approval workflow with automated email notifications.',
      'Leave balances are calculated dynamically, which streamlines the approval process.',
    ],
    tech: ['Power Automate', 'SharePoint', 'Power Apps'],
    features: ['Automated Leave Approval', 'Email Notifications', 'Dynamic Leave Calculations', 'SharePoint Integration', 'Workflow Automation'],
  },
]
