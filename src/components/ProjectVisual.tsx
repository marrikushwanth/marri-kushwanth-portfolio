import type { Project } from '../data/projects'
import FlowVisual, { type FlowColumn } from './FlowVisual'

const flows: Record<string, { columns: FlowColumn[]; note: string }> = {
  deims: {
    columns: [
      { title: 'Evidence', items: ['AES-256 encrypted file'], tone: 'blue' },
      { title: 'SHA-256 hash stored in', items: ['File', 'Database (MySQL)', 'Blockchain (Solidity)'], tone: 'cyan' },
      { title: 'Verification', items: ['Compare hashes', 'Integrity report'], tone: 'violet' },
    ],
    note: 'Overview of the evidence integrity workflow',
  },
  parkinsons: {
    columns: [
      { title: 'Speech recording', items: ['Mel', 'CQT', 'Gammatone'], tone: 'blue' },
      { title: 'Model', items: ['CSRLM · FIEM', 'ASFM · FFRM', 'Shared MobileNetV3-Small'], tone: 'cyan' },
      { title: 'Output', items: ["Parkinson's", 'Healthy'], tone: 'violet' },
    ],
    note: 'Overview of the classification pipeline',
  },
  leave: {
    columns: [
      { title: 'Request', items: ['Power Apps form'], tone: 'blue' },
      { title: 'Workflow', items: ['Power Automate approval', 'Dynamic leave calculation'], tone: 'cyan' },
      { title: 'Result', items: ['Email notification', 'SharePoint record'], tone: 'violet' },
    ],
    note: 'Overview of the approval workflow',
  },
}

export default function ProjectVisual({ project }: { project: Project }) {
  if (project.image) {
    return <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" className="h-full w-full object-cover" />
  }
  const f = flows[project.id]
  if (!f) return null
  return (
    <FlowVisual
      columns={f.columns}
      footer={<p className="text-center text-xs text-muted">{f.note}</p>}
    />
  )
}
