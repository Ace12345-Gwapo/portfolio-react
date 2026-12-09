import type { SocialIconName } from '../data/portfolio'
import { FacebookGlyph, GithubGlyph, LinkedInGlyph } from './BrandGlyphs'

export default function SocialGlyph({ name, size = 20 }: { name: SocialIconName; size?: number }) {
  if (name === 'facebook') return <FacebookGlyph size={size} />
  if (name === 'linkedin') return <LinkedInGlyph size={size} />
  return <GithubGlyph size={size} />
}
