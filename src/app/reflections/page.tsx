'use client';

import Header from '@/components/Header';
import ReflectionsTimeline from '@/components/ReflectionsTimeline';
import { getReflections } from '@/data/reflections';

export default function ReflectionsPage() {
    const reflections = getReflections();

    return (
        <div style={{ backgroundColor: 'var(--color-bg-primary)' }}>
            <Header />
            <ReflectionsTimeline reflections={reflections} />
        </div>
    );
}
