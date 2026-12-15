import { generatePageMetadata } from '@/lib/metadata'
import { challenges } from '@/data/challenges'
import SectionWrapper from '@/components/ui/SectionWrapper'
import Eyebrow from '@/components/ui/Eyebrow'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import DecorativeBg from '@/components/ui/DecorativeBg'
import JsonLd from '@/components/shared/JsonLd'
import Image from 'next/image'
import { breadcrumbJsonLd } from '@/lib/agentSeo'

const challenge = challenges.find((c) => c.slug === 'mujina-s9')!

export const metadata = generatePageMetadata({
  title: 'Mujina on S9 Challenge',
  description:
    'Port Mujina, the open-source mining firmware, to the Antminer S9. Get as close to stock hashrate as you can. Deadline January 21, 2027. Prizes: fame, glory, and a one-of-a-kind Mujina T-shirt.',
  path: '/challenges/mujina-s9',
  ogImage: '/og/og-mujina-s9.png',
})

const entrySteps = [
  {
    step: '01',
    title: 'Fork Mujina',
    note: 'Start from the mainline repo at github.com/256foundation/mujina',
    link: { label: '256foundation/mujina', href: 'https://github.com/256foundation/mujina' },
  },
  {
    step: '02',
    title: 'Port it to the Antminer S9',
    note: 'Bring your own control board OS, hack the driver, squeeze the hashboards.',
  },
  {
    step: '03',
    title: 'Publish your repo publicly on GitHub',
    note: 'Anyone can read your work, build on it, and learn from it. That\'s the point.',
  },
  {
    step: '04',
    title: 'Post on X tagging @256FOUNDATION',
    note: 'Link to your repo — plus images backing up your righteous hack. Benchmark screenshots, hashrate readouts, the machine itself glowing in the dark. Show us the proof.',
    link: { label: '@256FOUNDATION', href: 'https://x.com/256FOUNDATION' },
  },
]

const judgingCriteria = [
  {
    title: 'Hashrate',
    note: 'How close you get to stock S9 performance',
  },
  {
    title: 'Stability',
    note: 'It mines for days, not minutes',
  },
  {
    title: 'Craft',
    note: 'Clean code, sane tuning, a port others can actually build on',
  },
  {
    title: 'Upstreamability',
    note: 'Work that could find its way into mainline Mujina',
  },
  {
    title: 'Documented wins',
    note: 'Clever tricks, written down so the next person learns them',
  },
]

export default function MujinaS9ChallengePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Challenges', path: '/challenges' },
          { name: 'Mujina on S9 Challenge', path: '/challenges/mujina-s9' },
        ])}
      />

      {/* Hero */}
      <SectionWrapper decorative className="border-b border-gray-200 dark:border-[#1f1f1f]">
        <DecorativeBg glowPosition="50% 0%" gridOpacity={0.07} />
        <Image
          src="/challenges/mujina-s9-banner.webp"
          alt="256 Foundation Mujina S9 Challenge banner — Mujina mascot and an Antminer S9"
          width={1672}
          height={941}
          priority
          className="mb-8 w-full rounded-xl border border-gray-200 dark:border-[#1f1f1f]"
        />
        <div className="max-w-3xl">
          <Eyebrow className="mb-4">256 Foundation Challenges</Eyebrow>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            The Mujina on S9 Challenge
          </h1>
          <p className="mt-5 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Port Mujina to the Antminer S9. Win fame, glory, and a t-shirt.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge status="active">Deadline: {challenge.deadline}</Badge>
            <Badge status="in-person">Winners announced live at Telehash</Badge>
          </div>
        </div>
      </SectionWrapper>

      {/* The challenge */}
      <SectionWrapper className="border-b border-gray-200 dark:border-[#1f1f1f]">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            The Challenge
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-8 text-gray-600 dark:text-gray-400">
            <p>
              The Antminer S9 is a legend — the miner that put Bitcoin mining on every
              continent, still grinding away in basements and hostings years after Bitmain
              moved on. And it&apos;s stuck on closed firmware.
            </p>
            <p>
              Mujina is the 256 Foundation&apos;s open-source mining firmware. Today it runs
              on modern machines. The question is: how far back can it go?
            </p>
            <p className="font-medium text-gray-900 dark:text-white">We want you to find out.</p>
            <p>
              Port{' '}
              <a
                href="https://github.com/256foundation/mujina"
                className="font-medium text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 dark:text-white dark:decoration-gray-700 dark:hover:decoration-white"
              >
                Mujina
              </a>{' '}
              to the Antminer S9 and show us how good an open port can be. No restrictions
              on approach — bring your own control board OS, hack the driver, squeeze the
              hashboards. Bring the whole machine back to life.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* How to enter */}
      <SectionWrapper className="border-b border-gray-200 dark:border-[#1f1f1f]">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          How to Enter
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {entrySteps.map((step) => (
            <Card key={step.step}>
              <div className="flex gap-4">
                <span className="text-sm font-semibold text-gray-400 dark:text-gray-600">
                  {step.step}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {step.note}
                  </p>
                  {step.link && (
                    <a
                      href={step.link.href}
                      className="mt-2 inline-block text-sm font-medium text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 dark:text-white dark:decoration-gray-700 dark:hover:decoration-white"
                    >
                      {step.link.label}
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-gray-600 dark:text-gray-400">
          Entries are public repos — anyone can read your work, build on it, and learn from
          it. That&apos;s the point.{' '}
          <strong className="text-gray-900 dark:text-white">
            Deadline: {challenge.deadline}.
          </strong>{' '}
          Winners announced live at the 256 Foundation Telehash.
        </p>
      </SectionWrapper>

      {/* Judging */}
      <SectionWrapper className="border-b border-gray-200 dark:border-[#1f1f1f]">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Judging
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600 dark:text-gray-400">
            The 256 Foundation team will review every qualifying entry and pick winners
            based on overall excellence of the implementation. There&apos;s no single magic
            number, but here&apos;s what earns points:
          </p>
          <ul className="mt-6 space-y-3">
            {judgingCriteria.map((criterion) => (
              <li key={criterion.title} className="flex gap-3">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-gray-900 dark:bg-white" />
                <span className="text-gray-600 dark:text-gray-400">
                  <strong className="font-semibold text-gray-900 dark:text-white">
                    {criterion.title}
                  </strong>{' '}
                  — {criterion.note}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>

      {/* Prizes */}
      <SectionWrapper className="border-b border-gray-200 dark:border-[#1f1f1f]">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Prizes
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {challenge.prizes.map((prize) => (
            <Card key={prize.title}>
              <div className="text-3xl" aria-hidden>
                {prize.emoji}
              </div>
              <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">{prize.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                {prize.description}
              </p>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      {/* Why */}
      <SectionWrapper>
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Why</h2>
          <div className="mt-4 space-y-4 text-lg leading-8 text-gray-600 dark:text-gray-400">
            <p>
              Bitcoin mining runs on hardware that gets thrown away too early. Open firmware
              means older machines stay useful, operators stay in control, and the code that
              moves your money is code you can read. The S9 is the proof case: if Mujina can
              drive the most ubiquitous miner of the last decade, it can drive anything.
            </p>
            <p className="font-medium text-gray-900 dark:text-white">
              Port it. Push it. Prove it.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="https://x.com/256FOUNDATION" external>
              Enter on X → @256FOUNDATION
            </Button>
            <Button href={challenge.forumUrl} external variant="secondary">
              Questions? Ask in the Mujina forum
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  )
}
