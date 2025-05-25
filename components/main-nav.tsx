import Link from "next/link"

export function MainNav() {
  return (
    <div className="flex items-center gap-6 text-sm">
      <Link href="/" className="font-medium">
        Statement Builder
      </Link>
      <nav className="flex items-center gap-4">
        <Link href="/templates" className="text-sm font-medium transition-colors hover:text-primary">
          Templates
        </Link>
        <Link href="/builder" className="text-sm font-medium transition-colors hover:text-primary">
          Builder
        </Link>
        <Link href="/generation" className="text-sm font-medium transition-colors hover:text-primary">
          Generation
        </Link>
        <Link href="/settings" className="text-sm font-medium transition-colors hover:text-primary">
          Settings
        </Link>
      </nav>
    </div>
  )
}
