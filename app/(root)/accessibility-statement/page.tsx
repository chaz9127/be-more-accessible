import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Be More Accessible | Accessibility Statement',
  description: 'Accessibility statement for Be More Accessible',
}

const AccessibilityStatement = () => {
  return (
    <div className="mx-auto w-11/12 max-w-300 px-2 py-10 font-medium">
      <h1 className="text-4xl leading-tight wrap-break-word tablet:text-6xl">
        Accessibility Statement for{' '}
        <span className="basic-information website-name">
          Be More Accessible
        </span>
      </h1>
      <p className="mt-5 text-lg leading-loose">
        This is an accessibility statement from{' '}
        <span className="basic-information organization-name">
          Be More Accessible
        </span>
        .
      </p>

      <h2 className="mt-10 text-3xl font-bold">Conformance status</h2>
      <p className="mt-4 leading-loose">
        The{' '}
        <a
          className="text-link underline underline-offset-4"
          href="https://www.w3.org/WAI/standards-guidelines/wcag/"
        >
          Web Content Accessibility Guidelines (WCAG)
        </a>{' '}
        defines requirements for designers and developers to improve
        accessibility for people with disabilities. It defines three levels of
        conformance: Level A, Level AA, and Level AAA.{' '}
        <span className="basic-information website-name">
          Be More Accessible
        </span>{' '}
        is{' '}
        <span
          className="basic-information conformance-status font-bold"
          data-printfilter="lowercase"
        >
          fully conformant
        </span>{' '}
        with{' '}
        <span className="basic-information conformance-standard font-bold">
          <span data-negate="">WCAG 2.2 level AA</span>.
        </span>{' '}
        <span>
          <span className="basic-information conformance-status">
            Fully conformant
          </span>{' '}
          means that{' '}
          <span className="basic-information conformance-meaning">
            the content fully conforms to the accessibility standard without any
            exceptions
          </span>
          .
        </span>
      </p>

      <h2 className="mt-10 text-3xl font-bold">Technical specifications</h2>
      <p className="mt-4 leading-loose">
        Accessibility of{' '}
        <span className="basic-information website-name">
          Be More Accessible
        </span>{' '}
        relies on the following technologies to work with the particular
        combination of web browser and any assistive technologies or plugins
        installed on your computer:
      </p>
      <ul className="technical-information technologies-used mt-4 list-disc space-y-2 pl-6">
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>Next.js</li>
        <li>TypeScript</li>
      </ul>
      <p className="mt-4 leading-loose">
        These technologies are relied upon for conformance with the
        accessibility standards used.
      </p>

      <h2 className="mt-10 text-3xl font-bold">Assessment approach</h2>
      <p className="mt-4 leading-loose">
        <span className="basic-information organization-name">
          Be More Accessible
        </span>{' '}
        assessed the accessibility of{' '}
        <span className="basic-information website-name">
          Be More Accessible
        </span>{' '}
        by the following approaches:
      </p>
      <ul className="technical-information assessment-approaches mt-4 list-disc space-y-2 pl-6">
        <li>Self-evaluation</li>
      </ul>

      <hr className="mt-10 border-border-strong" />

      <h2 className="mt-10 text-3xl font-bold">Date</h2>
      <p className="mt-4 leading-loose text-muted">
        This statement was created on{' '}
        <span className="basic-information statement-created-date">
          28 December 2026
        </span>{' '}
        using the{' '}
        <a
          className="text-link underline underline-offset-4"
          href="https://www.w3.org/WAI/planning/statements/"
        >
          W3C Accessibility Statement Generator Tool
        </a>
        .
      </p>
    </div>
  )
}

export default AccessibilityStatement
