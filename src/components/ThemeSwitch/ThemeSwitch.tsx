'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { IoIosMoon, IoIosSunny } from 'react-icons/io';
import { Button } from '../Button';

export function ThemeSwitch() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    const toggleTheme = (currentTheme: string) => {
        setTheme(currentTheme);
    };

    if (!mounted) {
        return null;
    }

    return (
        <Button
            type="button"
            variant="icon"
            onClick={() => toggleTheme(theme === 'dark' ? 'light' : 'dark')}
        >
            {theme === 'dark' ? (
                <IoIosMoon size={24} />
            ) : (
                <IoIosSunny size={24} />
            )}
        </Button>
    );
}
