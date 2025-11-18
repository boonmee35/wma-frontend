"use client";
import { IUser } from "@/types/IUser";
import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

interface UserContextType {
    user: IUser | null;
    loadingUser: boolean;
    refreshUser: () => Promise<void>;
}

const UserContext = createContext<UserContextType>({
    user: null,
    loadingUser: true,
    refreshUser: async () => { },
});

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<IUser | null>(null);
    const [loadingUser, setloadingUser] = useState(true);

    const refreshUserHandler = async () => {
        try {
            const res = await fetch("/api/auth/me", {
                method: "GET",
            })
            const data = await res.json();
            if (data.statusCode !== 200) {
                toast.error(data.message);
            }
            setUser(data.data);
        } catch (e) {
            toast.error("เกิดข้อผิดพลาดในการโหลดข้อมูล");
        }
    };

    useEffect(() => {
        refreshUserHandler();
    }, []);

    return (
        <UserContext.Provider value={{ user, loadingUser, refreshUser: refreshUserHandler }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);