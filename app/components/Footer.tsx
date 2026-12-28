import Link from 'next/link'

const Footer = () => {
  const FOOTER_LINKS = [
    {
      title: 'Articles',
      url: '/articles',
    },
    {
      title: 'Web',
      url: '/articles/web',
    },
    {
      title: 'Gaming',
      url: '/articles/gaming',
    },
    {
      title: 'Accessibility Statement',
      url: '/accessibility-statement',
    },
  ]
  return (
    <footer className="border-t border-t-border-strong">
      <div className="mx-auto flex w-11/12 max-w-300 justify-start gap-16 px-2 pt-10 max-mobile:flex-col">
        <div className="max-w-120">
          <h2 className="text-xl font-bold">Be More Accessible</h2>
          <p className="mt-3 text-lg">
            A personal project about web and game accessibility. Automated tools
            find only part of the problems, and so does this site&apos;s own
            testing. The accessibility statement lists what has and hasn&apos;t
            been checked.
          </p>
        </div>
        <div>
          <ul>
            {FOOTER_LINKS.map((linkObj) => {
              return (
                <li
                  key={`footer-link-${linkObj.title.toLocaleLowerCase()}`}
                  className="color-link h-10 text-link"
                >
                  <Link href={linkObj.url}>{linkObj.title}</Link>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-2 w-11/12 max-w-300 px-2 pb-10 text-muted">
        &copy; 2026 Hand coded by{' '}
        <a className="text-link underline" href="https://chasani.dev">
          Chasani Douglas
        </a>
      </p>
    </footer>
  )
}

export default Footer
