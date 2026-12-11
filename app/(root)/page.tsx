import Tag from "../components/Tag";
import Button from "../components/Button";

export default function Home() {
  return (
    <div className="flex flex-col w-full font-medium">
      <section id="intro" className="mt-18 max-w-200">
        <h1 className="text-4xl tablet:text-6xl wrap-break-word leading-tight">Accessibility for the web, gaming, and more.</h1>
        <p className="mt-5 max-w-prose">
          Practical articles on WCAG, assistive technology and game accessibility,
          written for people who build things and the people who test them.
        </p>
      </section>
      <section id="latest-article" className="mt-10 text-white">
        <strong className="text-sm">Latest article</strong>
        <article className="bg-feature-bg rounded-2xl mt-4 p-12 flex flex-col">
          <div className="flex gap-12 items-center max-tablet:flex-col">
            <div className="flex-1">
              <div className="flex gap-2">
                <Tag>Web</Tag>
                <Tag>AI</Tag>
              </div>
              <h2 className="mt-5 text-3xl tablet:text-5xl leading-tight">
                How AI can help with accessibility, and where it can't
              </h2>
              <p className="max-w-prose mt-5 leading-loose">
                AI is good at explaining problems and drafting fixes.
                It can't certify that anything is accessible. Here is a
                practical way to split the work between automated checks,
                AI, and people.
              </p>
              <p className="mt-5">
                Dec 8, 2026 · 9 min read
              </p>
              <Button className="mt-5 font-bold text-sm bg-white text-feature-cta-text" text="Read the article →" />
            </div>
            <div className="flex-1 rounded-2xl aspect-video max-w-120 my-15 bg-[#CBD7EE]/50 flex justify-center items-center max-tablet:max-w-full max-tablet:w-full max-tablet:my-0">
              Featured article image
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
