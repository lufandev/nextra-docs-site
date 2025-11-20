'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navigation = [
  {
    title: '入门指南',
    items: [
      { title: '概述', href: '/docs/getting-started' },
      { title: '安装', href: '/docs/getting-started/installation' },
    ]
  },
  {
    title: '基础知识',
    items: [
      { title: '概述', href: '/docs/basics' },
      { title: '路由系统', href: '/docs/basics/routing' },
      { title: '组件开发', href: '/docs/basics/components' },
    ]
  },
  {
    title: '进阶内容',
    items: [
      { title: '概述', href: '/docs/advanced' },
      { title: 'Server Components', href: '/docs/advanced/server-components' },
    ]
  },
]

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-black min-h-screen">
      <div className="flex gap-8">
        {/* 左侧导航栏 */}
        <aside className="w-64 flex-shrink-0">
          <nav className="sticky top-8 space-y-8">
            {navigation.map((section) => (
              <div key={section.title}>
                <h3 className="font-semibold text-sm text-gray-400 mb-2">
                  {section.title}
                </h3>
                <ul className="space-y-1">
                  {section.items.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`block px-3 py-2 text-sm rounded-md transition-colors ${
                            isActive
                              ? 'bg-gray-800 text-white font-medium'
                              : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
                          }`}
                        >
                          {item.title}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        {/* 主内容区 */}
        <main className="flex-1 min-w-0">
          <div className="prose prose-invert prose-gray max-w-none">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
