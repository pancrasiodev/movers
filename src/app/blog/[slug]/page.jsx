import React from 'react'
import { notFound } from 'next/navigation'
import { blogArticles } from '../../../data/blogData'
import BlogPostView from '../../../components/blog/BlogPostView'

export async function generateStaticParams() {
  return blogArticles.map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const article = blogArticles.find((a) => a.slug === slug)

  if (!article) {
    return {
      title: 'Article Not Found | Magic Movers Kenya',
    }
  }

  return {
    title: `${article.title} | Magic Movers Kenya`,
    description: article.excerpt,
    alternates: {
      canonical: `https://magicmoving.co.ke/blog/${article.slug}/`,
    },
    keywords: [
      article.category.toLowerCase(),
      'moving tips kenya',
      'movers in nairobi',
      'house moving guide',
    ],
    openGraph: {
      title: `${article.title} | Magic Movers Kenya`,
      description: article.excerpt,
      url: `https://magicmoving.co.ke/blog/${article.slug}/`,
      images: [{ url: article.image }],
      siteName: 'Magic Movers',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${article.title} | Magic Movers Kenya`,
      description: article.excerpt,
      images: [article.image],
    },
  }
}

export default async function DynamicBlogPostPage({ params }) {
  const { slug } = await params
  const article = blogArticles.find((a) => a.slug === slug)

  if (!article) {
    notFound()
  }

  // Select 2 related articles matching Image 5
  const relatedArticles = blogArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2)

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    image: `https://magicmoving.co.ke${article.image}`,
    datePublished: '2026-04-29T08:00:00+03:00',
    dateModified: '2026-05-01T08:00:00+03:00',
    author: {
      '@type': 'Person',
      name: article.author,
      jobTitle: article.authorRole,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Magic Movers Kenya',
      logo: {
        '@type': 'ImageObject',
        url: 'https://magicmoving.co.ke/images/logo-magic-movers-light.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://magicmoving.co.ke/blog/${article.slug}/`,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <BlogPostView article={article} relatedArticles={relatedArticles} />
    </>
  )
}
