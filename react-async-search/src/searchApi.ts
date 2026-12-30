export interface Item {
    id: number
    name: string
}

const items: Item[] = [
    'React', 'React Router', 'Redux', 'Vue', 'Vite', 'Vitest', 'TypeScript',
    'JavaScript', 'Node.js', 'Next.js', 'Angular', 'Svelte', 'Webpack', 'ESLint',
    'Prettier', 'Tailwind CSS', 'Zustand', 'GraphQL',
].map((datum, idx) => ({id: idx + 1, name: datum}))

export const searchItems = (keyword: string): Promise<Item[]> => {
    const delay = 300 + Math.random() * 900;
    return new Promise((resolve) => {
        setTimeout(() => {
            const k = keyword.trim().toLowerCase()
            resolve(items.filter((item) => item.name.toLowerCase().includes(k)))
        }, delay)
    })
}