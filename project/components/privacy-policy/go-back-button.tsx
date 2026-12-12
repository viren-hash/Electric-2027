import Link from 'next/link'

export function GoBackButton() {
  return (
    <Link
      href="/"
      className="group relative inline-flex h-12 w-44 items-center overflow-hidden rounded-full border border-slate-200 bg-white text-base font-medium text-[#171727] transition-colors hover:border-[#8bc34a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8bc34a]"
    >
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#8bc34a] transition-[width] duration-500 group-hover:w-[calc(100%-0.75rem)]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1024 1024"
          width="20"
          height="20"
          fill="currentColor"
          className="text-[#171727]"
        >
          <path d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64z" />
          <path d="m237.248 512 265.408 265.344a32 32 0 0 1-45.312 45.312l-288-288a32 32 0 0 1 0-45.312l288-288a32 32 0 1 1 45.312 45.312L237.248 512z" />
        </svg>
      </span>
      <span className="relative z-10 pl-12">Go Back</span>
    </Link>
  )
}
