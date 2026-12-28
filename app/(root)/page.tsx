import Tag from '../components/Tag'
import Button from '../components/Button'
import Image from 'next/image'

export default function Home() {
  return (
    <>
      <div className="flex w-full flex-col font-medium">
        <section id="intro" className="mt-10 max-w-200">
          <h1 className="text-4xl leading-tight wrap-break-word tablet:text-6xl">
            Accessibility for the web, gaming, and more.
          </h1>
          <p className="mt-5 max-w-prose">
            Practical articles on WCAG, assistive technology and game
            accessibility, written for people who build things and the people
            who test them.
          </p>
        </section>
        <section id="latest-article" className="mt-10">
          <strong className="text-3xl">Latest article</strong>
          <article className="mt-4 flex flex-col rounded-2xl bg-feature-bg p-8 text-white">
            <div className="flex items-center gap-12 max-tablet:flex-col">
              <div className="flex-1">
                <div className="flex gap-2">
                  <Tag>Web</Tag>
                  <Tag>AI</Tag>
                </div>
                <h2 className="mt-5 text-3xl leading-tight tablet:text-5xl">
                  How AI can help with accessibility, and where it can&rsquo;t
                </h2>
                <p className="mt-5 max-w-prose leading-loose">
                  AI is good at explaining problems and drafting fixes. It
                  can&rsquo;t certify that anything is accessible. Here is a
                  practical way to split the work between automated checks, AI,
                  and people.
                </p>
                <p className="mt-5">Dec 8, 2026 · 9 min read</p>
                <Button
                  className="mt-5 bg-white text-sm font-bold text-feature-cta-text"
                  text="Read the article →"
                />
              </div>
              <div className="my-15 flex max-w-120 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#CBD7EE]/50 max-tablet:my-0 max-tablet:w-full max-tablet:max-w-full">
                <Image
                  className="w-full"
                  loading="eager"
                  width={451}
                  height={341}
                  src="/images/ai-accessibility.webp"
                  alt="Image depicting AI and Accessibility"
                />
              </div>
            </div>
          </article>
        </section>
      </div>
    </>
  )
}
