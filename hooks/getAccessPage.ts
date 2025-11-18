export async function getAccessPage() {
  try {
    // ✅ ดึง URL ปัจจุบันจาก browser
    const currentUrl = window.location.pathname;

    const res = await fetch(
      `/api/users/menu?url=${encodeURIComponent(currentUrl)}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!res.ok) {
      throw new Error(`❌ API Request failed (${res.status})`);
    }

    const data = await res.json();
    return {
      permissions: data.data[0].module.permissions,
    };
  } catch (err: any) {
    console.error("Error in getAccessPage:", err);
    return { allowed: false, reason: err.message };
  }
}
