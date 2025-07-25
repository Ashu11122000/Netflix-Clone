import { useState, useEffect, useContext } from 'react';
import { FirebaseContext } from '../context/firebase';

export default function useAuthListener() {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('authUser')));
    const { auth } = useContext(FirebaseContext); // ✅ Get `auth` from context

    useEffect(() => {
        const listener = auth.onAuthStateChanged((authUser) => { // ✅ use `auth` directly
            if (authUser) {
                localStorage.setItem('authUser', JSON.stringify(authUser));
                setUser(authUser);
            } else {
                localStorage.removeItem('authUser');
                setUser(null);
            }
        });

        return () => listener(); // ✅ clean up the listener
    }, [auth]); // ✅ include `auth` in dependency array

    return { user };
}
