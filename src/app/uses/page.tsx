import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'

function ToolsSection({
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof Section>) {
  return (
    <Section {...props}>
      <ul role="list" className="space-y-16">
        {children}
      </ul>
    </Section>
  )
}

function Tool({
  title,
  href,
  children,
}: {
  title: string
  href?: string
  children: React.ReactNode
}) {
  return (
    <Card as="li">
      <Card.Title as="h3" href={href}>
        {title}
      </Card.Title>
      <Card.Description>{children}</Card.Description>
    </Card>
  )
}

export const metadata = {
  title: 'Uses',
  description:
    'Development tools, software, and resources I use daily to build web applications and write code.',
}

export default function Uses() {
  return (
    <SimpleLayout
      title="Tools and technologies that power my development workflow."
      intro="As a developer, having the right tools makes all the difference. Here's my current setup and the software I rely on for building web applications, solving problems, and continuous learning."
    >
      <div className="space-y-20">
        <ToolsSection title="Development Environment">
          <Tool title="Visual Studio Code">
            My primary code editor. The extensions ecosystem is incredible —
            from ESLint and Prettier for code quality, to Live Server for
            instant previews. The integrated terminal and Git support make it a
            complete development environment.
          </Tool>
          <Tool title="Chrome DevTools">
            Essential for debugging React applications and inspecting the DOM.
            The React Developer Tools extension has been invaluable for
            understanding component hierarchies and state management.
          </Tool>
          <Tool title="Git & GitHub">
            Version control is fundamental to my workflow. GitHub not only hosts
            my code but also serves as my portfolio, showcasing commit history
            and collaboration practices.
          </Tool>
          <Tool title="Node.js & npm">
            The backbone of modern JavaScript development. Managing packages,
            running build scripts, and testing — npm handles it all seamlessly.
          </Tool>
        </ToolsSection>
        <ToolsSection title="Core Technologies">
          <Tool title="React.js">
            My go-to library for building user interfaces. The component-based
            architecture and hooks make creating interactive UIs intuitive and
            maintainable.
          </Tool>
          <Tool title="JavaScript/TypeScript">
            The language of the web. From vanilla JavaScript fundamentals to
            modern ES6+ features, it&apos;s the foundation of everything I build
            on the frontend.
          </Tool>
          <Tool title="HTML & CSS">
            The building blocks of the web. I focus on semantic HTML and modern
            CSS features like Flexbox and Grid for responsive layouts.
          </Tool>
          <Tool title="Python">
            My language of choice for algorithms, data structures practice, and
            backend scripting. Clean syntax makes it perfect for problem-solving
            on coding platforms.
          </Tool>
        </ToolsSection>
        <ToolsSection title="Deployment & Hosting">
          <Tool title="Vercel">
            Deployment made simple. Push to GitHub, and Vercel handles the rest
            — automatic builds, instant previews, and global CDN. Used it for my
            e-commerce project with zero configuration hassle.
          </Tool>
          <Tool title="Netlify">
            Another excellent platform for deploying static sites and JAMstack
            applications. The continuous deployment workflow is seamless.
          </Tool>
        </ToolsSection>
        <ToolsSection title="Learning & Practice">
          <Tool title="LeetCode">
            Daily practice platform for data structures and algorithms. The
            discussion section helps me learn different approaches to solving
            the same problem.
          </Tool>
          <Tool title="MDN Web Docs">
            The definitive reference for web technologies. Whenever I need to
            understand a JavaScript method or CSS property, MDN is my first
            stop.
          </Tool>
          <Tool title="Stack Overflow">
            The developer&apos;s best friend. Reading through questions and
            answers has taught me countless debugging techniques and best
            practices.
          </Tool>
        </ToolsSection>
      </div>
    </SimpleLayout>
  )
}
