export interface Reflection {
    id: string;
    month: string; // e.g., "June"
    year: number; // e.g., 2025
    dateLabel: string; // e.g. "June 2025"
    title: string;
    image: string;
    description: string;
    content?: string; // Optional full content for the detail page
}

export const getReflections = (): Reflection[] => {
    const startDate = new Date('2025-06-01');
    const endDate = new Date(); // Today
    const reflections: Reflection[] = [];

    let currentDate = startDate;

    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    while (currentDate <= endDate) {
        const monthIndex = currentDate.getMonth();
        const year = currentDate.getFullYear();
        const monthName = monthNames[monthIndex];

        reflections.push({
            id: `${year}-${monthIndex}`,
            month: monthName,
            year: year,
            dateLabel: `${monthName} ${year}`,
            title: `Reflection: ${monthName} ${year}`,
            image: "/placeholder.jpg",
            description: "A placeholder reflection for this month. Scroll to see more.",
            content: `
# Reflection: ${monthName} ${year}

This is a detailed reflection for **${monthName} ${year}**. 

## What Happened
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

## Key Learnings
- Learning 1
- Learning 2
- Learning 3

## Looking Forward
Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            `
        });

        // Move to next month
        currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
    }

    return reflections;
};

export const getReflection = (id: string): Reflection | undefined => {
    const reflections = getReflections();
    return reflections.find(r => r.id === id);
};
