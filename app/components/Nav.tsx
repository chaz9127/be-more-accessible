'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Button from './Button'
import { useState } from 'react'
import { cn } from '@/lib/cn'

const Nav = () => {
  const [searchTerm, setSearchTerm] = useState<string>('')
  const pathname = usePathname()

  const NAV = [
    {
      title: 'Home',
      url: '/',
    },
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
      title: 'About',
      url: '/about',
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
    <nav
      aria-label="Main"
      className="mx-auto flex min-h-19 w-11/12 max-w-300 items-center justify-between font-bold max-tablet:flex-col max-tablet:items-start max-tablet:gap-2 max-tablet:pt-4"
    >
      <Link href="/" className="text-lg">
        Be More Accessible
      </Link>
      <ul className="inline">
        {NAV.map((nav) => {
          const isActive = pathname === nav.url
          return (
            <li key={nav.url} className={`inline-block text-sm`}>
              <Link
                href={nav.url}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'inline-block px-2 py-2',
                  isActive && 'border-b-4 border-accent',
                )}
              >
                {nav.title}
              </Link>
            </li>
          )
        })}
      </ul>
      <form
        role="search"
        className="flex w-full min-w-0 gap-2 tablet:w-auto"
        onSubmit={searchArticles}
      >
        <label htmlFor="search" className="sr-only">
          Search articles
        </label>
        <input
          id="search"
          name="search"
          type="search"
          value={searchTerm}
          onChange={setTerm}
          placeholder="Search articles"
          className="min-h-11 min-w-0 flex-1 rounded-lg border-2 border-border-strong px-3 py-2 font-light placeholder:text-gray-600 tablet:max-w-40 dark:placeholder:text-gray-400"
        />
        <Button type="submit" text="Search" icon="search" />
      </form>
    </nav>
  )
}

export default Nav
