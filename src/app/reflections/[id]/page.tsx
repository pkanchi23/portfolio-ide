import { getReflection } from '@/data/reflections';
import { notFound } from 'next/navigation';
import BlogPostContent from '@/components/BlogPostContent'; // Reuse the blog logic
import { BlogPost } from '@/lib/blog';

interface ReflectionPageProps {
    params: Promise<{ id: string }>;
}

export default async function ReflectionPage({ params }: ReflectionPageProps) {
    const { id } = await params;
    const reflection = getReflection(id);

    if (!reflection) {
        notFound();
    }

    // Adapt Reflection to BlogPost structure for reuse
    const adaptedPost: BlogPost = {
        slug: reflection.id,
        title: reflection.title,
        date: reflection.dateLabel,
        excerpt: reflection.description,
        content: reflection.content || '',
        tags: ['Reflection', reflection.year.toString()],
        readTime: '3 min',
        image: reflection.image
    };

    return <BlogPostContent post={adaptedPost} />;
}
