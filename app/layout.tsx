import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Link from "next/link";
import "./globals.css";
import "./highlight.css";

export const metadata: Metadata = {
  title: {
    default: "Next.js 学习笔记",
    template: "%s - Next.js 学习笔记",
  },
  description: "系统化的 Next.js 学习文档，涵盖基础到进阶的所有内容",
  icons: {
    icon: [
      {
        url: "/favicon.png",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-CN"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      dir="ltr"
      suppressHydrationWarning
    >
      <body className="bg-black">
        <nav className="border-b border-gray-800 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <Link
                  href="/"
                  className="flex items-center px-2 text-xl font-bold text-white"
                >
                  Next.js 学习笔记
                </Link>
                <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                  <Link
                    href="/"
                    className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    首页
                  </Link>
                  <Link
                    href="/docs"
                    className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    文档
                  </Link>
                  <Link
                    href="/docs/getting-started"
                    className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    快速开始
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
