import { type Metadata } from 'next'

import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'

function SpeakingSection({
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof Section>) {
  return (
    <Section {...props}>
      <div className="space-y-16">{children}</div>
    </Section>
  )
}

function Appearance({
  title,
  description,
  event,
  cta,
  href,
}: {
  title: string
  description: string
  event: string
  cta: string
  href: string
}) {
  return (
    <Card as="article">
      <Card.Title as="h3" href={href}>
        {title}
      </Card.Title>
      <Card.Eyebrow decorate>{event}</Card.Eyebrow>
      <Card.Description>{description}</Card.Description>
      <Card.Cta>{cta}</Card.Cta>
    </Card>
  )
}

export const metadata: Metadata = {
  title: 'Learning Journey',
  description:
    'Resources, courses, and learning paths that have shaped my development skills and continue to guide my growth as a software developer.',
}

export default function Speaking() {
  return (
    <SimpleLayout
      title="Continuous learning is the key to staying relevant in tech."
      intro="As a recent CS graduate entering the professional world, I've relied on various online resources, courses, and communities to build my skills. Here are some of the resources that have been most valuable in my learning journey."
    >
      <div className="space-y-20">
        <SpeakingSection title="Online Courses & Tutorials">
          <Appearance
            href="https://react.dev/learn"
            title="React Official Documentation"
            description="The best resource for learning React from the ground up. The new docs with interactive examples and deep dives into hooks made complex concepts crystal clear."
            event="Ongoing Learning"
            cta="Visit resource"
          />
          <Appearance
            href="https://javascript.info"
            title="The Modern JavaScript Tutorial"
            description="Comprehensive guide to modern JavaScript, covering everything from basics to advanced topics like async/await, closures, and prototypes."
            event="Web Development Fundamentals"
            cta="Visit resource"
          />
        </SpeakingSection>
        <SpeakingSection title="Problem Solving Practice">
          <Appearance
            href="https://leetcode.com"
            title="LeetCode"
            description="Daily practice on LeetCode has been crucial for strengthening my data structures and algorithms skills. Focusing on patterns rather than memorizing solutions."
            event="DSA Practice Platform"
            cta="Visit platform"
          />
          <Appearance
            href="https://www.hackerrank.com"
            title="HackerRank"
            description="Great platform for practicing algorithms and preparing for technical interviews. The problem sets are well-organized by difficulty and topic."
            event="Coding Challenge Platform"
            cta="Visit platform"
          />
        </SpeakingSection>
        <SpeakingSection title="Communities & Resources">
          <Appearance
            href="https://stackoverflow.com"
            title="Stack Overflow"
            description="The go-to resource for debugging and understanding programming concepts. Reading through discussions has taught me best practices and common pitfalls to avoid."
            event="Developer Community"
            cta="Visit community"
          />
          <Appearance
            href="https://developer.mozilla.org"
            title="MDN Web Docs"
            description="The definitive resource for web technologies. Whether it's HTML, CSS, or JavaScript, MDN's documentation is always my first stop."
            event="Web Development Reference"
            cta="Visit documentation"
          />
        </SpeakingSection>
      </div>
    </SimpleLayout>
  )
}

