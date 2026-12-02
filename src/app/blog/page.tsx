import Header from '@/components/Header';
import { getAllBlogPosts } from '@/data/blog-posts';
import BlogList from '@/components/BlogList';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Articles | Pranav Kanchi',
    description: 'Insights on investment banking, technology trends, and machine learning.',
};

export default function BlogPage() {
    const posts = getAllBlogPosts();

    return (
        <>
            <Header />
            <BlogList posts={posts} />
        </>
    );
}
