import { ProjectGrid } from '@/components/ProjectGrid'
import { SimpleLayout } from '@/components/SimpleLayout'
import { projects } from '@/lib/projects'

export const metadata = {
  title: 'Projects',
  description:
    'Things I’ve built trying to put my dent in the universe — products, protocols and experiments.',
}

export default function Projects() {
  return (
    <SimpleLayout
      title="Things I’ve made trying to put my dent in the blockchain ecosystem."
      intro="Majority of these projects are live so you can check them out and use them. I’m also leading development of VerifiedOnchain, a zero-knowledge protocol for seamless onchain verification."
    >
      <ProjectGrid projects={projects} columns={3} titleAs="h2" />
    </SimpleLayout>
  )
}
