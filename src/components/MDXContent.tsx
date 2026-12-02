'use client';

import { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface MDXComponentProps {
    children?: ReactNode;
    className?: string;
    href?: string;
    src?: string;
    alt?: string;
    [key: string]: any;
}

// Custom components for MDX
const components = {
    h1: ({ children, ...props }: MDXComponentProps) => (
        <h1 className="prose-h1" {...props}>{children}</h1>
    ),
    h2: ({ children, ...props }: MDXComponentProps) => (
        <h2 className="prose-h2" {...props}>{children}</h2>
    ),
    h3: ({ children, ...props }: MDXComponentProps) => (
        <h3 className="prose-h3" {...props}>{children}</h3>
    ),
    p: ({ children, ...props }: MDXComponentProps) => (
        <p className="prose-p" {...props}>{children}</p>
    ),
    a: ({ href, children, ...props }: MDXComponentProps) => {
        const isExternal = href?.startsWith('http');
        return (
            <Link
                href={href || '#'}
                className="prose-link"
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                {...props}
            >
                {children}
            </Link>
        );
    },
    img: ({ src, alt, ...props }: MDXComponentProps) => (
        <span className="prose-img-wrapper">
            <Image
                src={src || ''}
                alt={alt || ''}
                width={800}
                height={400}
                className="prose-img"
                {...props}
            />
            {alt && <span className="prose-img-caption">{alt}</span>}
        </span>
    ),
    code: ({ children, className, ...props }: MDXComponentProps) => {
        const isInline = !className;
        return (
            <code
                className={isInline ? 'prose-code-inline' : `prose-code ${className || ''}`}
                {...props}
            >
                {children}
            </code>
        );
    },
    pre: ({ children, ...props }: MDXComponentProps) => (
        <pre className="prose-pre" {...props}>
            {children}
        </pre>
    ),
    ul: ({ children, ...props }: MDXComponentProps) => (
        <ul className="prose-ul" {...props}>{children}</ul>
    ),
    ol: ({ children, ...props }: MDXComponentProps) => (
        <ol className="prose-ol" {...props}>{children}</ol>
    ),
    li: ({ children, ...props }: MDXComponentProps) => (
        <li className="prose-li" {...props}>{children}</li>
    ),
    blockquote: ({ children, ...props }: MDXComponentProps) => (
        <blockquote className="prose-blockquote" {...props}>{children}</blockquote>
    ),
    table: ({ children, ...props }: MDXComponentProps) => (
        <div className="prose-table-wrapper">
            <table className="prose-table" {...props}>{children}</table>
        </div>
    ),
    hr: (props: MDXComponentProps) => (
        <hr className="prose-hr" {...props} />
    ),
};

interface MDXContentProps {
    children: ReactNode;
}

export default function MDXContent({ children }: MDXContentProps) {
    return (
        <div className="prose prose-dark">
            {children}
        </div>
    );
}

export { components };
