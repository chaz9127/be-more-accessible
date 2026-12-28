import Image from 'next/image'
import Tag from './Tag'
import Link from 'next/link'

type ArticlePreviewProps = {
  imageSrc: string
  tags: string[]
  title: string
  description: string
  postedDate: Date
  readTime: string
  slug: string
}

const ArticlePreview = ({
  imageSrc,
  tags,
  title,
  description,
  postedDate,
  readTime,
  slug,
}: ArticlePreviewProps) => {
  const month = new Intl.DateTimeFormat('en', { month: 'short' }).format(
    postedDate,
  )
  const day = new Intl.DateTimeFormat('en', { day: '2-digit' }).format(
    postedDate,
  )
  const year = new Intl.DateTimeFormat('en', { year: 'numeric' }).format(
    postedDate,
  )

  return (
    <article className="relative max-w-87 overflow-hidden rounded-xl border border-border-strong bg-background focus-within:outline-2 focus-within:outline-offset-2 max-tablet:max-w-none">
      <div className="overflow-hidden">
        <Image
          className="w-full"
          loading="eager"
          width={350}
          height={200}
          src={imageSrc}
          alt="Image depicting AI and Accessibility"
        />
      </div>
      <div className="p-5">
        {tags.map((tag, idx) => (
          <Tag key={`article-preview-${tag}-${idx}`}>{tag}</Tag>
        ))}
        <h3 className="mt-3 text-2xl font-bold underline underline-offset-6">
          <Link
            href={`/article/${slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {title}
          </Link>
        </h3>
        <p className="mt-3 text-lg text-muted">{description}</p>
        <span className="mt-3 inline-block text-muted">
          {`${month} ${day}, ${year}`} · {readTime}
        </span>
      </div>
    </article>
  )
}

export default ArticlePreview
