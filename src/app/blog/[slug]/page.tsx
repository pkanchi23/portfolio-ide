import { getAllBlogPosts, getBlogPost, getBlogPostRelativePath } from '@/data/blog-posts';
import { notFound } from 'next/navigation';
import BlogPostContent from '@/components/BlogPostContent';
import type { Metadata } from 'next';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = getBlogPost(slug);

    if (!post) {
        return {
            title: 'Post Not Found',
        };
    }

    return {
        title: `${post.title} | Pranav Kanchi`,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            type: 'article',
            publishedTime: post.date,
            tags: post.tags,
            images: post.coverImage ? [post.coverImage] : [],
        },
    };
}

export default async function BlogPostPage({ params }: PageProps) {
    const { slug } = await params;
    const post = getBlogPost(slug);
    const relativePath = getBlogPostRelativePath(slug);

    if (!post || !relativePath) {
        notFound();
    }

    return <BlogPostContent post={post} relativePath={relativePath} />;
}

// Generate static params for all blog posts
export function generateStaticParams() {
    const posts = getAllBlogPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}
