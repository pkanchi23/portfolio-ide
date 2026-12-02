import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
    try {
        const { title, slug, excerpt, content, tags, readTime } = await request.json();

        // Basic validation
        if (!title || !slug || !content) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const date = new Date().toISOString().split('T')[0];

        // Construct file content
        const fileContent = `---
title: "${title.replace(/"/g, '\\"')}"
date: "${date}"
excerpt: "${excerpt.replace(/"/g, '\\"')}"
readTime: "${readTime || '5 min'}"
tags: [${tags.map((t: string) => `"${t}"`).join(', ')}]
---

${content}`;

        const filePath = path.join(process.cwd(), 'src/content/blog', `${slug}.md`);

        // Check if file already exists
        if (fs.existsSync(filePath)) {
            return NextResponse.json({ error: 'Post with this slug already exists' }, { status: 409 });
        }

        fs.writeFileSync(filePath, fileContent);

        return NextResponse.json({ message: 'Post created successfully', slug });
    } catch (error) {
        console.error('Error creating post:', error);
        return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
    }
}
