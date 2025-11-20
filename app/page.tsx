export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="text-center">
            <h1 className="text-7xl font-bold tracking-tight sm:text-8xl mb-8">
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Next.js
              </span>
              <span className="block text-white mt-2">学习笔记</span>
            </h1>
            <p className="mt-6 text-xl leading-8 text-gray-300 max-w-3xl mx-auto">
              系统化的 Next.js 学习文档，涵盖从基础到进阶的所有内容。
              记录学习过程，分享实践经验。
            </p>
            <div className="mt-12 flex items-center justify-center gap-x-6">
              <a
                href="/docs"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-sm hover:bg-gray-100 transition-colors"
              >
                开始阅读文档
              </a>
              <a 
                href="/docs/getting-started" 
                className="text-sm font-semibold leading-6 text-white hover:text-gray-300 transition-colors"
              >
                快速开始 <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border border-gray-700">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-white mb-3">系统学习路径</h3>
            <p className="text-gray-400">
              从基础概念到进阶技巧，循序渐进的学习路线
            </p>
          </div>
          <div className="relative p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border border-gray-700">
            <div className="text-4xl mb-4">💡</div>
            <h3 className="text-xl font-semibold text-white mb-3">实战案例</h3>
            <p className="text-gray-400">
              丰富的代码示例和最佳实践，学以致用
            </p>
          </div>
          <div className="relative p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border border-gray-700">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-semibold text-white mb-3">持续更新</h3>
            <p className="text-gray-400">
              跟踪 Next.js 最新特性，保持内容时效性
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-center text-gray-500">
            © {new Date().getFullYear()} Next.js 学习笔记. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
