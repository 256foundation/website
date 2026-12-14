import { generatePageMetadata } from '@/lib/metadata'
import { challenges } from '@/data/challenges'
import SectionWrapper from '@/components/ui/SectionWrapper'
import Eyebrow from '@/components/ui/Eyebrow'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import TextLink from '@/components/ui/TextLink'
import DecorativeBg from '@/components/ui/DecorativeBg'
import JsonLd from '@/components/shared/JsonLd'
import { breadcrumbJsonLd } from '@/lib/agentSeo'

export const metadata = generatePageMetadata({
  title: 'Challenges',
  description:
    '256 Foundation community challenges: open-source mining contests with real prizes. Fame, glory, and the occasional one-of-a-kind t-shirt.',
  path: '/challenges',
})

export default function ChallengesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Challenges', path: '/challenges' }])} />
      <SectionWrapper decorative className="border-b border-gray-200 dark:border-[#1f1f1f]">
        <DecorativeBg glowPosition="50% 0%" gridOpacity={0.07} />
        <div className="max-w-2xl">
          <Eyebrow className="mb-4">Challenges</Eyebrow>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            Community challenges
          </h1>
          <p className="mt-5 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Open-source mining contests from the 256 Foundation. Real hardware, real
            ports, real prizes — fame, glory, and the occasional one-of-a-kind t-shirt.
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-6 sm:grid-cols-2">
          {challenges.map((challenge) => (
            <Card key={challenge.slug} hover>
              <div className="flex items-center justify-between gap-3">
                <Badge status={challenge.status === 'open' ? 'active' : 'completed'}>
                  {challenge.status === 'open' ? 'Open' : 'Concluded'}
                </Badge>
                <span className="text-sm text-gray-500 dark:text-gray-500">
                  Ends {challenge.deadline}
                </span>
              </div>
              <h2 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">
                {challenge.title}
              </h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">{challenge.summary}</p>
              <TextLink href={`/challenges/${challenge.slug}`} className="mt-4">
                View challenge →
              </TextLink>
            </Card>
          ))}
        </div>
      </SectionWrapper>
    </>
  )
}
