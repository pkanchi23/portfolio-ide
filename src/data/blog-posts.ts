import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'src/content/blog');

export interface BlogPost {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    tags: string[];
    readTime: string;
    coverImage?: string;
    githubUrl?: string;
}

export interface BlogPostWithContent extends BlogPost {
    content: string;
}

export function getAllBlogPosts(): BlogPost[] {
    const years = fs.readdirSync(contentDirectory);
    const posts: BlogPost[] = [];

    years.forEach(year => {
        const yearPath = path.join(contentDirectory, year);
        if (!fs.statSync(yearPath).isDirectory()) return;

        const files = fs.readdirSync(yearPath);
        files.forEach(file => {
            if (file.endsWith('.mdx') || file.endsWith('.md')) {
                const slug = file.replace(/\.mdx?$/, '');
                const fullPath = path.join(yearPath, file);
                const fileContents = fs.readFileSync(fullPath, 'utf8');
                const { data } = matter(fileContents);

                posts.push({
                    slug,
                    title: data.title,
                    date: data.date,
                    excerpt: data.excerpt,
                    tags: data.tags || [],
                    readTime: data.readTime || '5 min',
                    coverImage: data.coverImage,
                    githubUrl: data.githubUrl,
                });
            }
        });
    });

    return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogPost(slug: string): BlogPostWithContent | undefined {
    const years = fs.readdirSync(contentDirectory);

    for (const year of years) {
        const yearPath = path.join(contentDirectory, year);
        if (!fs.statSync(yearPath).isDirectory()) continue;

        const files = fs.readdirSync(yearPath);
        for (const file of files) {
            if (file.replace(/\.mdx?$/, '') === slug) {
                const fullPath = path.join(yearPath, file);
                const fileContents = fs.readFileSync(fullPath, 'utf8');
                const { data, content } = matter(fileContents);

                return {
                    slug,
                    title: data.title,
                    date: data.date,
                    excerpt: data.excerpt,
                    tags: data.tags || [],
                    readTime: data.readTime || '5 min',
                    coverImage: data.coverImage,
                    githubUrl: data.githubUrl,
                    content,
                };
            }
        }
    }

    return undefined;
}

// Get the relative file path for GitHub edit URL
export function getBlogPostRelativePath(slug: string): string | undefined {
    const years = fs.readdirSync(contentDirectory);

    for (const year of years) {
        const yearPath = path.join(contentDirectory, year);
        if (!fs.statSync(yearPath).isDirectory()) continue;

        const files = fs.readdirSync(yearPath);
        for (const file of files) {
            if (file.replace(/\.mdx?$/, '') === slug) {
                return `${year}/${file}`;
            }
        }
    }

    return undefined;
}
