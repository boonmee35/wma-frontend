import { useState, useEffect } from 'react';
import { mockUsers, MockUser } from '@/data/mockUsers';

// 1. Hook จะคืนค่า state ต่างๆ ออกไปให้คอมโพเนนต์ใช้
export function useUserData(id: number) {
    // 2. สร้าง State สำหรับเก็บข้อมูล, สถานะการโหลด, และข้อผิดพลาด
    const [user, setUser] = useState<MockUser | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // 3. ใช้ useEffect เพื่อดึงข้อมูลเมื่อ id เปลี่ยนแปลง
    useEffect(() => {
        const fetchUser = () => {
            setLoading(true);
            setError(null);

            try {
                const foundUser = mockUsers.find((user) => user.id === id);

                if (foundUser) {
                    setUser(foundUser);
                } else {
                    setUser(null);
                    setError(`ไม่พบผู้ใช้งานที่มี ID: ${id}`);
                }
            } catch (e) {
                setError("เกิดข้อผิดพลาดในการค้นหาข้อมูล");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();

    }, [id]);

    return { user, loading, error };
}