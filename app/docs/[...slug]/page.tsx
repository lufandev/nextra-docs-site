import fs from 'fs'
import path from 'path'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { notFound } from 'next/navigation'

interface PageProps {
  params: Promise<{
    slug: string[]
  }>
}

export async function generateStaticParams() {
  const contentDir = path.join(process.cwd(), 'content')
  
  function getFiles(dir: string): string[] {
    const files = fs.readdirSync(dir)
    let allFiles: string[] = []
    
    files.forEach(file => {
      const filePath = path.join(dir, file)
      const stat = fs.statSync(filePath)
      
      if (stat.isDirectory()) {
        allFiles = allFiles.concat(getFiles(filePath))
      } else if (file.endsWith('.mdx')) {
        allFiles.push(filePath)
      }
    })
    
    return allFiles
  }

  const files = getFiles(contentDir)
  
  return files.map(file => {
    const relativePath = path.relative(contentDir, file)
    const slug = relativePath.replace(/\.mdx$/, '').split(path.sep)
    // 处理 index.mdx 的情况
    if (slug[slug.length - 1] === 'index') {
      slug.pop()
    }
    return { slug }
  })
}

import rehypeHighlight from 'rehype-highlight'
import rehypeSlug from 'rehype-slug'

// ... (保持前面的代码不变)

export default async function DocPage({ params }: PageProps) {
  const { slug } = await params
  const contentDir = path.join(process.cwd(), 'content')
  
  // 尝试查找文件
  let filePath = path.join(contentDir, ...slug) + '.mdx'
  if (!fs.existsSync(filePath)) {
    // 尝试查找 index.mdx
    filePath = path.join(contentDir, ...slug, 'index.mdx')
  }

  if (!fs.existsSync(filePath)) {
    notFound()
  }

  const source = fs.readFileSync(filePath, 'utf8')

  return (
    <article className="prose prose-invert prose-gray max-w-none">
      <MDXRemote 
        source={source} 
        options={{
          mdxOptions: {
            rehypePlugins: [
              rehypeHighlight,
              rehypeSlug,
            ],
          },
        }}
      />
    </article>
  )
}
