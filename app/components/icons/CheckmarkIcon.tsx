type Props = React.SVGProps<SVGSVGElement>

const CheckmarkIcon = (props: Props) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M3.75 9.375L7.125 12.75L14.25 5.25"
      strokeWidth="1.875"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="currentColor"
    />
  </svg>
)

export default CheckmarkIcon
