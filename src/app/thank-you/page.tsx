import { type Metadata } from 'next'

import { SimpleLayout } from '@/components/SimpleLayout'

export const metadata: Metadata = {
  title: "You're Subscribed",
  description: 'Thanks for subscribing to my updates.',
}

export default function ThankYou() {
  return (
    <SimpleLayout
      title="Thanks for subscribing!"
      intro="I'll send you an email whenever I publish a new article, launch a new project, or share something interesting about web development and programming. You can unsubscribe at any time."
    />
  )
}
