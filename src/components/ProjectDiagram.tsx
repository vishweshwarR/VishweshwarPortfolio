import type { ProjectId } from '../data/portfolio'
import { CabpFrameworkSvg, EnterprisePulseAnalyticsSvg, PayPulseArchitectureSvg } from './ProjectVisuals'

const visuals = {
  paypulse: PayPulseArchitectureSvg,
  enterprisepulse: EnterprisePulseAnalyticsSvg,
  cabp: CabpFrameworkSvg,
}

export function ProjectDiagram({ id }: { id: ProjectId }) {
  const Diagram = visuals[id]
  return <Diagram />
}
