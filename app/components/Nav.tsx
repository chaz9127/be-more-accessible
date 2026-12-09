'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const Nav = () => {
  const pathname = usePathname()

  const NAV = [
    {
      title: 'Home',
      url: '/'
    },
    {
      title: 'Articles',
      url: '/articles'
    },
    {
      title: 'Web',
      url: '/articles/web'
    },
    {
      title: 'Gaming',
      url: '/articles/Gaming'
    },
    {
      title: 'About',
      url: '/about'
    },
  ]
  return (
    <nav className="w-full h-10 flex items-center justify-between">
      <h1 className="text-lg">Be More Accessible</h1>
      <ul className="inline">
        {NAV.map((nav) => {
          const isActive = pathname === nav.url
          return (
            <li key={nav.url} className={`inline-block text-sm px-2 pb-0.5 ${isActive && 'border-b-2'}`}>
              <Link href={nav.url} aria-current={isActive ? 'page' : undefined}>
                {nav.title}
              </Link>
            </li>
          )
        })}
      </ul>
      <div className='flex'>
        <input type="search" placeholder="Search articles" className='border rounded-sm text-sm px-2 py-1 font-light'/>
        <button>
          Search
        </button>
      </div>
    </nav>
  );
}

export default Nav