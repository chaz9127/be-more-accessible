import SearchIcon from './icons/SearchIcon'
import CheckmarkIcon from './icons/CheckmarkIcon'
import { cn } from '@/lib/cn'

type ButtonProps = Omit<React.ComponentProps<'button'>, 'children'> & {
  icon?: 'search' | 'checkmark'
  text?: string
}

const ICONS = {
  search: SearchIcon,
  checkmark: CheckmarkIcon,
}

const Button = ({
  type = 'button',
  icon,
  text = '',
  className,
  ...rest
}: ButtonProps) => {
  const Icon = icon ? ICONS[icon] : null
  return (
    <button
      type={type}
      className={cn(
        'flex min-h-11 cursor-pointer items-center justify-center gap-1 rounded-lg bg-accent px-3 text-lg text-on-accent',
        className,
      )}
      {...rest}
    >
      {Icon && (
        <span>
          <Icon aria-hidden="true" />
        </span>
      )}
      <span>{text}</span>
    </button>
  )
}

export default Button
