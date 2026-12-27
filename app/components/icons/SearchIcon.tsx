type Props = React.SVGProps<SVGSVGElement>

const SearchIcon = (props: Props) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M13.5 8.25C13.5 11.1495 11.1495 13.5 8.25 13.5C5.35051 13.5 3 11.1495 3 8.25C3 5.35051 5.35051 3 8.25 3C11.1495 3 13.5 5.35051 13.5 8.25Z"
      strokeWidth="1.875"
      stroke="currentColor"
    />
    <path
      d="M15 15L12 12"
      strokeWidth="1.875"
      strokeLinecap="round"
      stroke="currentColor"
    />
  </svg>
)

export default SearchIcon
