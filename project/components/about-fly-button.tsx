import Link from 'next/link'

export function AboutFlyButton() {
  return (
    <Link href="/about" className="about-fly-button">
      <span>About Us</span>
    </Link>
  )
}
