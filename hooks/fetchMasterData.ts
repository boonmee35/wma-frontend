import { toast } from "react-toastify";

/**
 * ดึงข้อมูลแบบมี page/limit (Generic)
 * @template T - Type ของข้อมูลใน array
 * @param endpoint เช่น "/api/roles"
 * @param page หน้าปัจจุบัน (default = 1)
 * @param options optional: setData, setTotalPages, setCurrentPage, setLoading, limit
 */
export async function fetchMasterData<T>(
  endpoint: string,
  options: {
    setData: (data: T[] | T | any) => void;
    setTotalPages?: (val: number) => void;
    setCurrentPage?: (val: number) => void;
    setLoading?: (val: boolean) => void;
    limit?: number;
  }
) {
  const { setData, setTotalPages, setCurrentPage, setLoading, limit } = options;

  try {
    setLoading?.(true);

    const pageSize = limit || Number(process.env.NEXT_PUBLIC_PAGE_SIZE) || 10;

    const url = `${endpoint}`;

    const res = await fetch(`/api`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        method: "GET",
        base_url: url,
      }),
    });

    if (!res.ok) throw new Error("โหลดข้อมูลไม่สำเร็จ");

    const data = await res.json();

    if (data.statusCode === 200) {
      const items = (data.data.data || data.data || []) as T[];
      setData(items);
      setTotalPages?.(data.data.totalPages);
      setCurrentPage?.(data.data.page);
    } else {
      toast.error(data.message || data.data.message || "เกิดข้อผิดพลาดจาก API");
      setData([]);
    }
  } catch (err: any) {
    console.error(err);
    toast.error(err.message || "เกิดข้อผิดพลาดในการโหลดข้อมูล");
    setData([]);
  } finally {
    setLoading?.(false);
  }
}