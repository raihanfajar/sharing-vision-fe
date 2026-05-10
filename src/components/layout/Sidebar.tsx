'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, PlusSquare, Eye } from 'lucide-react'

const navItems = [
  { label: 'All Posts', href: '/posts', icon: LayoutDashboard },
  { label: 'Add New', href: '/add', icon: PlusSquare },
  { label: 'Preview', href: '/preview', icon: Eye },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-60 min-h-screen bg-sidebar border-r border-sidebar-border flex flex-col shrink-0">
      {/* Brand */}
      <div className="px-6 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-sm font-bold">SV</span>
          </div>
          <span className="font-semibold text-sidebar-foreground tracking-tight">
            Sharing Vision
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive =
            href === '/posts'
              ? pathname.startsWith('/posts')
              : pathname.startsWith(href)

          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group
                ${
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-sm'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                }`}
            >
              <Icon
                size={17}
                className={`shrink-0 transition-colors ${
                  isActive ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'
                }`}
              />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-sidebar-border">
        <p className="text-xs text-muted-foreground">Post Article Dashboard</p>
      </div>
    </aside>
  )
}
