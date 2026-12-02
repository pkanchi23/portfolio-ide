'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function NewPostPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        excerpt: '',
        readTime: '5 min',
        tags: '',
        content: `# New Article

## Introduction

Start writing here...

## Section 1

## Conclusion
`
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const newData = { ...prev, [name]: value };
            if (name === 'title' && !prev.slug) {
                newData.slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
            }
            return newData;
        });
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const uploadData = new FormData();
        uploadData.append('image', file);

        try {
            setLoading(true);
            const res = await fetch('/api/blog/upload', {
                method: 'POST',
                body: uploadData,
            });
            const data = await res.json();

            if (data.url) {
                const imageMarkdown = `\n![${file.name}](${data.url})\n`;
                setFormData(prev => ({
                    ...prev,
                    content: prev.content + imageMarkdown
                }));
            }
        } catch (error) {
            console.error('Upload failed', error);
            alert('Upload failed');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/blog/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean)
                }),
            });

            if (res.ok) {
                router.push('/blog');
            } else {
                const data = await res.json();
                alert(data.error || 'Failed to create post');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to connect to server');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Header />
            <main style={{ paddingTop: 'var(--space-32)', paddingBottom: 'var(--space-24)' }}>
                <div className="container container-narrow">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="section-heading">Create New Post</h1>

                        <form onSubmit={handleSubmit} className="stack" style={{ gap: 'var(--space-6)' }}>
                            <div className="card" style={{ padding: 'var(--space-6)' }}>
                                <div className="stack" style={{ gap: 'var(--space-4)' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 600 }}>Title</label>
                                        <input
                                            type="text"
                                            name="title"
                                            value={formData.title}
                                            onChange={handleChange}
                                            required
                                            style={{
                                                width: '100%',
                                                padding: 'var(--space-3)',
                                                borderRadius: 'var(--radius-md)',
                                                border: '1px solid var(--color-border)',
                                                background: 'var(--color-bg-secondary)',
                                                color: 'var(--color-text-primary)',
                                            }}
                                        />
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 600 }}>Slug</label>
                                            <input
                                                type="text"
                                                name="slug"
                                                value={formData.slug}
                                                onChange={handleChange}
                                                required
                                                style={{
                                                    width: '100%',
                                                    padding: 'var(--space-3)',
                                                    borderRadius: 'var(--radius-md)',
                                                    border: '1px solid var(--color-border)',
                                                    background: 'var(--color-bg-secondary)',
                                                    color: 'var(--color-text-primary)',
                                                }}
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 600 }}>Read Time</label>
                                            <input
                                                type="text"
                                                name="readTime"
                                                value={formData.readTime}
                                                onChange={handleChange}
                                                style={{
                                                    width: '100%',
                                                    padding: 'var(--space-3)',
                                                    borderRadius: 'var(--radius-md)',
                                                    border: '1px solid var(--color-border)',
                                                    background: 'var(--color-bg-secondary)',
                                                    color: 'var(--color-text-primary)',
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 600 }}>Excerpt</label>
                                        <textarea
                                            name="excerpt"
                                            value={formData.excerpt}
                                            onChange={handleChange}
                                            rows={2}
                                            required
                                            style={{
                                                width: '100%',
                                                padding: 'var(--space-3)',
                                                borderRadius: 'var(--radius-md)',
                                                border: '1px solid var(--color-border)',
                                                background: 'var(--color-bg-secondary)',
                                                color: 'var(--color-text-primary)',
                                                resize: 'vertical',
                                            }}
                                        />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 600 }}>Tags (comma separated)</label>
                                        <input
                                            type="text"
                                            name="tags"
                                            value={formData.tags}
                                            onChange={handleChange}
                                            placeholder="AI, Finance, Tech"
                                            style={{
                                                width: '100%',
                                                padding: 'var(--space-3)',
                                                borderRadius: 'var(--radius-md)',
                                                border: '1px solid var(--color-border)',
                                                background: 'var(--color-bg-secondary)',
                                                color: 'var(--color-text-primary)',
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="card" style={{ padding: 'var(--space-6)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
                                    <label style={{ fontWeight: 600 }}>Content (Markdown)</label>
                                    <div className="btn btn-secondary" style={{ position: 'relative', overflow: 'hidden' }}>
                                        <span>+ Upload Image</span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            style={{
                                                position: 'absolute',
                                                top: 0,
                                                left: 0,
                                                width: '100%',
                                                height: '100%',
                                                opacity: 0,
                                                cursor: 'pointer',
                                            }}
                                        />
                                    </div>
                                </div>

                                <textarea
                                    name="content"
                                    value={formData.content}
                                    onChange={handleChange}
                                    rows={20}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: 'var(--space-4)',
                                        borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--color-border)',
                                        background: 'var(--color-bg-secondary)',
                                        color: 'var(--color-text-primary)',
                                        fontFamily: 'var(--font-mono)',
                                        resize: 'vertical',
                                        lineHeight: 1.6,
                                    }}
                                />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
                                <button
                                    type="button"
                                    onClick={() => router.back()}
                                    className="btn btn-secondary"
                                    disabled={loading}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={loading}
                                >
                                    {loading ? 'Publishing...' : 'Publish Post'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
