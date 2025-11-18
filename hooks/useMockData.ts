import { useState, useEffect } from 'react';

// 1. เปลี่ยน Signature ของ Hook
// - ใช้ <T extends { id: number | string }> เพื่อบอกว่า T คือ object ประเภทใดก็ได้ที่มี id เป็น number หรือ string
// - รับ dataArray: T[] เข้ามาเป็น argument ที่สอง
export function useMockData<T extends { id: number | string }>(
    id: number | null,
    dataArray: T[]
) {
    // 2. เปลี่ยน Type ของ state ให้เป็น T
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (id === null || !dataArray) {
            setLoading(false);
            return;
        }

        setLoading(true);
        // 3. ค้นหาข้อมูลจาก dataArray ที่รับเข้ามา
        const foundData = dataArray.find((req) => req.id === id);

        if (foundData) {
            setData(foundData);
            setError(null);
        } else {
            setData(null);
            setError(`ไม่พบข้อมูลสำหรับ ID: ${id}`);
        }
        setLoading(false);

        // 4. เพิ่ม dataArray เข้าไปใน dependency array
        // เพื่อให้ Hook ทำงานใหม่ถ้าชุดข้อมูลต้นทางเปลี่ยน
    }, [id, dataArray]);

    return { data, loading, error };
}