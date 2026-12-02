'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import { Reflection } from '@/data/reflections';
import Link from 'next/link';

interface ReflectionsTimelineProps {
    reflections: Reflection[];
}

export default function ReflectionsTimeline({ reflections }: ReflectionsTimelineProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [timelineWidth, setTimelineWidth] = useState(0);
    const [viewportWidth, setViewportWidth] = useState(0);
    const [hasScrolled, setHasScrolled] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (scrollRef.current) {
                setTimelineWidth(scrollRef.current.scrollWidth);
                setViewportWidth(window.innerWidth);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [reflections]);

    const { scrollYProgress } = useScroll({
        target: containerRef,
    });

    // Track when user starts scrolling to hide indicator
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (latest > 0.01 && !hasScrolled) {
            setHasScrolled(true);
        }
    });

    const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    // Start with latest month (right side), scroll left to older months
    // At progress 0: show rightmost (newest) -> x = 0
    // At progress 1: show leftmost (oldest) -> x = -(timelineWidth - viewportWidth)
    const maxTranslate = timelineWidth > viewportWidth ? -(timelineWidth - viewportWidth) : 0;
    const x = useTransform(smoothProgress, [0, 1], [0, maxTranslate]);

    // Calculate line width to only span from first to last dot
    const dotGap = 200; // Gap between dots
    const lineWidth = reflections.length > 1 ? (reflections.length - 1) * dotGap : 0;

    return (
        <div ref={containerRef} style={{ height: '600vh', position: 'relative' }}>
            <div style={{
                position: 'sticky',
                top: 0,
                height: '100vh',
                overflow: 'hidden',
                background: 'var(--color-bg-primary)',
                display: 'flex',
                flexDirection: 'column',
            }}>
                {/* Header */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 10,
                    padding: 'var(--space-8)',
                }}>
                    <div className="container" style={{ padding: 0 }}>
                        <h1 className="section-heading" style={{ marginBottom: 'var(--space-2)' }}>Monthly Reflections</h1>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                            Scroll to journey through time
                        </p>
                    </div>
                </div>

                {/* Timeline container - perfectly centered */}
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: 0,
                    right: 0,
                    transform: 'translateY(-50%)',
                    height: '400px',
                    display: 'flex',
                    alignItems: 'center',
                }}>
                    {/* Scrolling container with line and nodes */}
                    <motion.div
                        ref={scrollRef}
                        style={{
                            x,
                            display: 'flex',
                            gap: `${dotGap}px`,
                            paddingLeft: '50vw', // Center first item
                            paddingRight: '50vw', // Center last item
                            alignItems: 'center',
                            position: 'relative',
                        }}
                    >
                        {/* Timeline line - spans only between dots */}
                        <div style={{
                            position: 'absolute',
                            left: 'calc(50vw + 120px)', // Start at first dot center
                            width: `${lineWidth}px`,
                            height: '4px',
                            background: 'white',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            zIndex: 1,
                            boxShadow: '0 0 10px rgba(255, 255, 255, 0.3)',
                        }} />

                        {reflections.map((reflection, index) => (
                            <TimelineNode
                                key={reflection.id}
                                reflection={reflection}
                                index={index}
                            />
                        ))}
                    </motion.div>
                </div>

                {/* Scroll indicator - disappears after scrolling */}
                <motion.div
                    initial={{ opacity: 0.6 }}
                    animate={{ opacity: hasScrolled ? 0 : 0.6 }}
                    transition={{ duration: 0.3 }}
                    style={{
                        position: 'absolute',
                        bottom: 'var(--space-8)',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 'var(--space-2)',
                        pointerEvents: 'none',
                    }}
                >
                    <span style={{ fontSize: 'var(--font-size-xs)', fontFamily: 'var(--font-mono)' }}>scroll</span>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 5v14M5 12l7 7 7-7" />
                        </svg>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}

function TimelineNode({ reflection, index }: {
    reflection: Reflection,
    index: number,
}) {
    const [isHovered, setIsHovered] = useState(false);
    const isAbove = index % 2 === 0;

    return (
        <Link href={`/reflections/${reflection.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <motion.div
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                style={{
                    position: 'relative',
                    width: '240px',
                    cursor: 'pointer',
                    height: '400px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                {/* Dot - centered on timeline, middle aligned */}
                <motion.div
                    animate={{
                        scale: isHovered ? 1.3 : 1,
                        backgroundColor: isHovered ? 'white' : 'black',
                        boxShadow: isHovered ? '0 0 15px rgba(255, 255, 255, 0.6)' : 'none',
                    }}
                    transition={{ duration: 0.2 }}
                    style={{
                        width: '14px',
                        height: '14px',
                        borderRadius: '50%',
                        border: '2px solid white',
                        position: 'absolute',
                        left: '50%',
                        top: '50%',
                        transform: 'translate(-50%, -50%)',
                        zIndex: 5,
                    }}
                />

                {/* Card - positioned directly above or below, centered over dot */}
                <motion.div
                    initial={{ opacity: 0.5 }}
                    animate={{
                        opacity: isHovered ? 1 : 0.7,
                        scale: isHovered ? 1.02 : 1,
                    }}
                    transition={{ duration: 0.2 }}
                    style={{
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '240px',
                        ...(isAbove ? { bottom: 'calc(50% + 25px)' } : { top: 'calc(50% + 25px)' }),
                    }}
                >
                    {/* Date Label */}
                    <div style={{
                        textAlign: 'center',
                        marginBottom: isAbove ? '0' : 'var(--space-3)',
                        marginTop: isAbove ? 'var(--space-3)' : '0',
                        fontSize: 'var(--font-size-xs)',
                        fontFamily: 'var(--font-mono)',
                        color: isHovered ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                        letterSpacing: '0.1em',
                        order: isAbove ? 2 : 0,
                    }}>
                        {reflection.dateLabel}
                    </div>

                    {/* Card */}
                    <div
                        style={{
                            padding: 'var(--space-4)',
                            width: '100%',
                            background: isHovered
                                ? 'rgba(255,255,255,0.08)'
                                : 'rgba(255,255,255,0.03)',
                            border: isHovered ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(255,255,255,0.08)',
                            borderRadius: 'var(--radius-md)',
                            order: 1,
                        }}
                    >
                        {/* Thumbnail */}
                        <div style={{
                            width: '100%',
                            aspectRatio: '16/9',
                            background: 'rgba(255,255,255,0.05)',
                            borderRadius: 'var(--radius-sm)',
                            marginBottom: 'var(--space-3)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--color-text-muted)',
                            fontSize: '10px',
                        }}>
                            <span style={{ opacity: 0.5 }}>📝</span>
                        </div>

                        <h3 style={{
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 600,
                            marginBottom: 'var(--space-1)',
                            lineHeight: 1.3,
                            color: isHovered ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                        }}>
                            {reflection.title}
                        </h3>
                        <p style={{
                            fontSize: '11px',
                            color: 'var(--color-text-muted)',
                            lineHeight: 1.4,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                        }}>
                            {reflection.description}
                        </p>

                        <motion.div
                            animate={{ opacity: isHovered ? 1 : 0 }}
                            style={{
                                marginTop: 'var(--space-3)',
                                color: 'white',
                                fontSize: '10px',
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-1)',
                            }}
                        >
                            Read more
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </motion.div>
                    </div>
                </motion.div>
            </motion.div>
        </Link>
    );
}
