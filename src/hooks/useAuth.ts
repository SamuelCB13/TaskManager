"use client";

import { useRouter } from "next/navigation";

export function useAuth() {
    const router = useRouter();

    const logout = () => {
        localStorage.removeItem("token");
        router.push("/login");
    };

    const isAuthenticated = () => {
        return !!localStorage.getItem("token");
    };

    return { logout, isAuthenticated };
}
