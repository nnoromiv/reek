import { RootState } from "@/store";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function Index() {
    const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

    const [mounted, setMounted] = useState(false);

    // Ensure component is mounted before redirect
    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return; // wait until mounted

        if (!isAuthenticated) {
            router.replace('/onboarding');
        } else {
            router.replace('/home');
        }
    }, [mounted, isAuthenticated]);

    return null;
}
