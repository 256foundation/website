// ── Navigation ────────────────────────────────────────────────
export interface NavItem {
  label: string
  href: string
  external?: boolean
  divider?: boolean
  children?: NavItem[]
}

// ── Site stats ────────────────────────────────────────────────
export interface SiteStats {
  btcRaised: number
  blocksFound: number
  totalGrantees: number
}

// ── Team ──────────────────────────────────────────────────────
export interface SocialLinks {
  x?: string
  nostr?: string
  github?: string
  website?: string
  telegram?: string
}

export interface TeamMember {
  name: string
  handle?: string
  role: string
  bio: string
  headshot: string
  links: SocialLinks
}

// ── Projects ──────────────────────────────────────────────────
export type ProjectSlug = 'ember-one' | 'libre-board' | 'mujina' | 'hydrapool'
export type ProjectType = 'hardware' | 'software'

export interface ProjectLogo {
  /** Wide/banner image (e.g. social card with text) */
  banner?: string
  /** Portrait or square character/mascot image */
  character?: string
  /** Square icon/logomark */
  icon?: string
}

export interface KeySpec {
  label: string
  value: string
}

export interface ProjectArchitect {
  name: string
  handle: string
  x: string
}

export interface PillarProject {
  slug: ProjectSlug
  type: ProjectType
  name: string
  tagline: string
  description: string
  /** The closed / permissioned reality this layer answers ("the risk"). */
  whyNecessary: string
  /** What an open version does, teaches, and unlocks ("the open answer"). */
  whatItDoes: string
  keySpecs: KeySpec[]
  keyFeatures: string[]
  architect: ProjectArchitect
  status: 'active' | 'completed' | 'paused'
  externalUrl: string
  githubUrl: string
  forumCategory: string
  forumCategoryApiUrl: string
  /** Optional brand typeface for the project title. Falls back to font-display. */
  titleFont?: 'bridge-officer'
  logo?: ProjectLogo
}

// ── Community ─────────────────────────────────────────────────
/** A channel or destination the community lives in (forum, chat, etc.). */
export interface CommunityChannel {
  label: string
  description: string
  href: string
  external?: boolean
}

/**
 * A project surfaced on /community. `community-directed` projects run their own
 * restricted fund (OSMU, Hashrate Heatpunks); `we-serve` projects are ecosystem
 * projects the Foundation supports but does not direct.
 */
export interface CommunityProject {
  name: string
  abbr: string
  description: string
  /** Longer description paragraphs shown under the one-line description, when present. */
  detail?: string[]
  href: string
  /** Optional Zaprite (or similar) link to donate to this project's own restricted fund. */
  donateHref?: string
  logo?: string
  logoDark?: string
  logoLight?: string
  relationship: 'community-directed' | 'we-serve'
}

// ── Supporters ────────────────────────────────────────────────
export interface Supporter {
  name: string
  image: string
  link: string
  tier: 1 | 2 | 3
}

// ── TeleHash ──────────────────────────────────────────────────
export interface TeleHashEventStats {
  peakHashrate: string
  avgHashrate: string
  totalHashes: string
  uniqueWorkers: number
  uniqueUsers: number
  acceptedShares: number
  rejectRate: string
  bestShare: string
}

export interface TeleHashLeaderboardEntry {
  rank: number
  user: string    // npub, @handle, or plain name
  name?: string   // resolved display name (from Nostr profile, if known)
  hashes: string  // human-readable e.g. "22.67 ZH"
  share: string   // "73.60%"
}

export interface TeleHashEvent {
  number: number
  date: string
  blockFound: boolean
  btcRaised?: number
  blockUrl?: string
  videoUrl?: string
  summary?: string
  photos?: string[]   // paths relative to /public, e.g. '/telehash/th3-01.jpg'
  stats?: TeleHashEventStats
  leaderboard?: TeleHashLeaderboardEntry[]
}

// ── FAQ ───────────────────────────────────────────────────────
export interface FAQItem {
  question: string
  answer: string
  category: 'foundation' | 'donations' | 'grants' | 'projects' | 'technical'
  /** Optional contextual links rendered under the answer (e.g. the public record). */
  related?: { label: string; href: string }[]
}

// ── Transparency ──────────────────────────────────────────────
/** One link in a transparency category. Label only; no annotations. */
export interface TransparencyLink {
  label: string
  href: string
  external?: boolean
  /** Same-origin file, such as a PDF. Rendered as a plain anchor, not a client route. */
  file?: boolean
}

/**
 * A category on /transparency: a heading and its links. `note` carries a short
 * muted line when a category has no links yet (e.g. the report not published).
 */
export interface TransparencyCategory {
  title: string
  items: TransparencyLink[]
  note?: string
}

// ── Substack ──────────────────────────────────────────────────
export interface SubstackPost {
  title: string
  link: string
  pubDate: string
  description?: string
  image?: string
}

// ── Podcast (POD256) ──────────────────────────────────────────
export interface PodcastEpisode {
  title: string
  link: string
  pubDate: string
  description?: string
  /** itunes:episode number, when the feed sets one */
  episode?: number
  /** Human-readable running time, e.g. "1h 05m" */
  duration?: string
  /** Episode art; in practice the show logo, which every episode reuses */
  image?: string
}

// ── Newsroom ──────────────────────────────────────────────────
/**
 * Newsroom categories. The display names live in
 * components/newsroom/categories.ts; this union is the frontmatter vocabulary.
 * `grant-announcement` is the only category that feeds the grants-page
 * funding log, so a typo here silently drops a post out of that log.
 */
export type NewsroomCategory =
  | 'perspective'
  | 'foundation-news'
  | 'project-update'
  | 'highlight'
  | 'grant-announcement'
  | 'security'

export interface NewsroomPost {
  slug: string
  title: string
  date: string
  author: string
  category: NewsroomCategory
  excerpt: string
  /**
   * Project name for a funding announcement. Free text, rendered as a label on
   * the grants log card; never a link. Only meaningful with
   * category `grant-announcement`, ignored elsewhere.
   */
  project?: string
  /**
   * Which grant program funded the work — powers the log card's chip. Only
   * meaningful with category `grant-announcement`; an unrecognized value drops
   * the chip rather than erroring.
   */
  program?: 'core' | 'general'
  /** Optional funding term, e.g. "Four months, September to December". Rendered verbatim when present. */
  term?: string
  coverImage?: string
  ogImage?: string
  /**
   * Shorter title for <title>/og:title only, leaving the on-page headline
   * alone. Search and social truncate around 60 characters, and the site
   * appends " | 256 Foundation" (17), so set this when the headline runs long.
   */
  seoTitle?: string
  /** Pins the post above the date-sorted list and claims the home-page slot */
  featured?: boolean
}
