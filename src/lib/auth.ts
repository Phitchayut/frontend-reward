// export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';


// export const openFacebookLogin = () => {
// window.location.href = `${API_BASE}/auth/facebook`;
// };


// export async function authStatus() {
// const res = await fetch(`${API_BASE}/auth/status`, { credentials: 'include' });
// return res.json();
// }


// export async function logout() {
// await fetch(`${API_BASE}/auth/logout`, {
// method: 'POST',
// credentials: 'include',
// headers: { 'Content-Type': 'application/json' }
// });
// }
// api.ts (หรือไฟล์เดียวกับที่คุณแปะมา)
export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

// เรียกตอนหน้าโหลดครั้งเดียว: เก็บ token จาก hash + เคลียร์ #_=_ ของ Facebook
export function bootstrapAuthFromUrl() {
  const url = new URL(window.location.href);

  // เคลียร์ fragment #_=_ ที่ FB ชอบแถม
  if (url.hash === '#_=_') {
    history.replaceState(null, '', url.pathname + url.search);
  }

  // เก็บ token จาก #token=...
  const m = url.hash.match(/[#&]token=([^&]+)/);
  if (m) {
    const token = decodeURIComponent(m[1]);
    localStorage.setItem('auth_token', token);
    // ล้าง hash ออกจาก URL ให้สะอาด
    history.replaceState(null, '', url.pathname + url.search);
  }
}

export const openFacebookLogin = () => {
  window.location.href = `${API_BASE}/auth/facebook`;
};

// ⬇️ ดึงสถานะด้วย Bearer token (ไม่ต้องใช้ credentials แล้ว)
export async function authStatus() {
  const t = localStorage.getItem('auth_token') || '';
  const res = await fetch(`${API_BASE}/auth/status`, {
    headers: t ? { Authorization: `Bearer ${t}` } : {},
  });
  return res.json();
}

// ⬇️ logout: ล้าง token ฝั่ง client และ (ถ้ายังใช้ session ควบคู่) แจ้ง backend ด้วย
export async function logout() {
  localStorage.removeItem('auth_token'); // เคลียร์ JWT ฝั่ง client

  // ถ้าคุณยังรัน session ที่ backend อยู่ด้วย จะเรียกต่อก็ได้ (ไม่บังคับเมื่อใช้ JWT)
  try {
    await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // ไม่ต้อง credentials อีกต่อไปเมื่อย้ายมาใช้ JWT
    });
  } catch {
    // เงียบไว้ได้
  }
}
