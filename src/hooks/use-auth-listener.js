import { useState, useEffect } from 'react';

export default function useAuthListener() {
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem('authUser');
        return storedUser ? JSON.parse(storedUser) : null;
    });

    useEffect(() => {
        // Optional: Polling or event subscription could go here in a real auth system
        const checkAuth = () => {
            const storedUser = localStorage.getItem('authUser');
            setUser(storedUser ? JSON.parse(storedUser) : null);
        };

        // Example: simulate checking on mount or with events (e.g., storage change)
        checkAuth();

        // Optionally listen to "storage" event across tabs
        const handleStorageChange = (event) => {
            if (event.key === 'authUser') {
                checkAuth();
            }
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    return { user };
}
