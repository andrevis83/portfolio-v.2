'use client';

import { ThemeProvider as ThemeProviderComponent } from 'next-themes';

export function ThemeProvider({
    children,
}: {
    children: Readonly<React.ReactNode>;
}) {
    return <ThemeProviderComponent>{children}</ThemeProviderComponent>;
}
