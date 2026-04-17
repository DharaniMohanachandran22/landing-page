import { Studio } from 'sanity'
import { sanityConfig } from '../sanity/sanity.config'

export default function SanityStudio() {
  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <Studio config={sanityConfig} />
    </div>
  )
}
