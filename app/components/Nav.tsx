'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import SearchIcon from './icons/SearchIcon'
import { useState } from 'react'

const Nav = () => {
  const [searchTerm, setSearchTerm] = useState<string>('')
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
      url: '/articles/gaming'
    },
    {
      title: 'About',
      url: '/about'
    },
  ]

  const searchArticles = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log(searchTerm)
  }

  const setTerm = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
  }
  return (
    <nav aria-label="Main" className="w-full min-h-19 flex items-center justify-between max-tablet:flex-col max-tablet:items-start max-tablet:gap-2 max-tablet:pt-4">
      <Link href="/" className="text-lg">Be More Accessible</Link>
      <ul className="inline">
        {NAV.map((nav) => {
          const isActive = pathname === nav.url
          return (
            <li key={nav.url} className={`inline-block text-sm`}>
              <Link href={nav.url} aria-current={isActive ? 'page' : undefined } className={`inline-block px-2 py-2 ${isActive ? 'border-b-4 border-accent': ''}`}>
                {nav.title}
              </Link>
            </li>
          )
        })}
      </ul>
      <form role="search" className='flex gap-2' onSubmit={searchArticles}>
        <label htmlFor="search" className="sr-only">Search articles</label>
        <input id="search" name="search" type="search" value={searchTerm} onChange={setTerm} placeholder="Search articles" className='placeholder:text-gray-600 dark:placeholder:text-gray-400 min-h-11 max-w-40 border-2 border-border-strong rounded-lg py-2 px-3 font-light'/>
        <button type="submit" className="cursor-pointer min-h-11 max-w-28 px-3 bg-accent rounded-lg text-on-accent flex items-center gap-1 justify-center">
          <span className="pb-0.5">
            <SearchIcon aria-hidden="true"/>
          </span>
          <span>Search</span>
        </button>
      </form>
    </nav>
  );
}

export default Nav