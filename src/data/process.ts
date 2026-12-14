export interface ProcessStep {
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  { title: 'Brief', description: 'We talk through your goals, audience and scope.' },
  { title: 'Design', description: 'Wireframes and visuals shaped around your brand.' },
  { title: 'Build', description: 'Development across web, app or content.' },
  { title: 'Test', description: 'Checked across devices before anything ships.' },
  { title: 'Launch', description: 'Deployed, handed over, and ready to grow.' },
]
