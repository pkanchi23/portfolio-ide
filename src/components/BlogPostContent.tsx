'use client';

import Header from '@/components/Header';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import { useEffect, useState } from 'react';
import { components } from '@/components/MDXContent';
import remarkGfm from 'remark-gfm';
import rehypePrism from 'rehype-prism-plus';
import type { BlogPostWithContent } from '@/data/blog-posts';

interface BlogPostContentProps {
    post: BlogPostWithContent;
    relativePath: string;
}

export default function BlogPostContent({ post, relativePath }: BlogPostContentProps) {
    const [mdxSource, setMdxSource] = useState<MDXRemoteSerializeResult | null>(null);

    useEffect(() => {
        async function compileMDX() {
            const compiled = await serialize(post.content, {
                mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [rehypePrism],
                },
            });
            setMdxSource(compiled);
        }
        compileMDX();
    }, [post.content]);

    // GitHub repository URL - update this to your actual repo
    const githubRepoUrl = post.githubUrl || 'https://github.com/pkanchi23/portfolio-site';
    const githubEditUrl = `${githubRepoUrl}/edit/main/src/content/blog/${relativePath}`;

    return (
        <>
            <Header />
            <main style={{ paddingTop: 'var(--space-32)', paddingBottom: 'var(--space-24)' }}>
                <article className="container container-narrow">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Edit on GitHub link */}
                        <div style={{
                            textAlign: 'right',
                            marginBottom: 'var(--space-4)',
                        }}>
                            <a
                                href={githubEditUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link-arrow"
                                style={{
                                    fontSize: 'var(--text-sm)',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 'var(--space-2)'
                                }}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                </svg>
                                Edit on GitHub
                            </a>
                        </div>

                        {/* Back link */}
                        <Link href="/blog" className="link-arrow" style={{ marginBottom: 'var(--space-8)', display: 'inline-flex' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="19" y1="12" x2="5" y2="12" />
                                <polyline points="12 19 5 12 12 5" />
                            </svg>
                            <span>Back to articles</span>
                        </Link>

                        {/* Tags */}
                        <div style={{
                            display: 'flex',
                            gap: 'var(--space-2)',
                            marginBottom: 'var(--space-6)',
                            flexWrap: 'wrap',
                        }}>
                            {post.tags.map((tag) => (
                                <span key={tag} className="badge">{tag}</span>
                            ))}
                        </div>

                        {/* Title */}
                        <h1 style={{
                            fontSize: 'clamp(2rem, 5vw, 3rem)',
                            fontWeight: 800,
                            lineHeight: 1.2,
                            marginBottom: 'var(--space-6)',
                            letterSpacing: '-0.03em',
                        }}>
                            {post.title}
                        </h1>

                        {/* Meta */}
                        <div style={{
                            display: 'flex',
                            gap: 'var(--space-4)',
                            fontSize: 'var(--text-sm)',
                            color: 'var(--color-text-muted)',
                            marginBottom: 'var(--space-12)',
                        }}>
                            <span>{new Date(post.date).toLocaleDateString('en-US', {
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric',
                            })}</span>
                            <span>·</span>
                            <span>{post.readTime}</span>
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="blog-content"
                    >
                        {mdxSource && (
                            <MDXRemote {...mdxSource} components={components} />
                        )}
                    </motion.div>

                    {/* Back to blog */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                        style={{
                            marginTop: 'var(--space-12)',
                            paddingTop: 'var(--space-12)',
                            borderTop: '1px solid var(--color-border)',
                            textAlign: 'center',
                        }}
                    >
                        <Link href="/blog" className="btn btn-secondary">
                            ← View All Articles
                        </Link>
                    </motion.div>
                </article>
            </main>
        </>
    );
}
