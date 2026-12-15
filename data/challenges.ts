export interface ChallengePrize {
  emoji: string
  title: string
  description: string
}

export interface Challenge {
  slug: string
  status: 'open' | 'concluded'
  title: string
  tagline: string
  summary: string
  deadline: string
  deadlineIso: string
  prizes: ChallengePrize[]
  forumUrl: string
}

export const challenges: Challenge[] = [
  {
    slug: 'mujina-s9',
    status: 'open',
    title: 'Mujina on S9 Challenge',
    tagline: 'Port Mujina to the Antminer S9. Win fame, glory, and a t-shirt.',
    summary:
      'Port the 256 Foundation\'s open-source mining firmware to the Antminer S9 and get as close to stock hashrate as you can. Winners announced live at Telehash.',
    deadline: 'January 21, 2027',
    deadlineIso: '2027-01-21',
    prizes: [
      {
        emoji: '🏆',
        title: 'Fame',
        description:
          'Your port, featured by the 256 Foundation, your name in front of the open mining community',
      },
      {
        emoji: '⚡',
        title: 'Glory',
        description: 'Eternal bragging rights as the person who freed the S9',
      },
      {
        emoji: '👕',
        title: 'A custom, one-of-a-kind Mujina T-Shirt',
        description: 'Not sold, not reproduced. There is exactly one.',
      },
    ],
    forumUrl: 'https://forum.256foundation.org/c/mujina/7',
  },
]
