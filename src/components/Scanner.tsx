import { Html5QrcodeScanner } from 'html5-qrcode';
import { useEffect, useRef } from 'react';
import { API_BASE } from '../lib/auth';

export default function Scanner({ onToast }: { onToast?: (msg:string, sev:'success'|'error')=>void }) {
  const divRef = useRef<HTMLDivElement>(null);

  // กันยิงซ้ำ
  const isProcessingRef = useRef(false);
  const cooldownUntilRef = useRef(0);

  useEffect(() => {
    if (!divRef.current) return;

    const scanner = new Html5QrcodeScanner('qr-reader', {
      fps: 10,
      qrbox: 250,
      rememberLastUsedCamera: true,
    }, /* verbose= */ false);

    const onSuccess = async (decoded: string) => {
      const now = Date.now();
      if (isProcessingRef.current || now < cooldownUntilRef.current) {
        return; // ตัดทิ้งวนซ้ำ
      }
      isProcessingRef.current = true;
      cooldownUntilRef.current = now + 1500; // คูลดาวน์ ~1.5s

      try {
        const parsed = JSON.parse(decoded);
        const code = parsed?.code;
        if (!code) throw new Error('QR ไม่ถูกต้อง');

        const token = localStorage.getItem('auth_token') || '';
        const res = await fetch(`${API_BASE}/api/redeem`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({ code }),
        });

        const data = await res.json();
        if (!res.ok) {
          // แปลสถานะให้ชัด
          if (res.status === 409) throw new Error('QR นี้ถูกใช้ไปแล้ว');
          if (res.status === 410) throw new Error('QR หมดอายุแล้ว');
          if (res.status === 403) throw new Error('QR ไม่ถูกต้อง');
          if (res.status === 429) throw new Error('กรุณารอสักครู่ก่อนสแกนอีกครั้ง');
          if (res.status === 401) throw new Error('กรุณาเข้าสู่ระบบก่อน');
          throw new Error(data?.error || 'Redeem failed');
        }

        if (data.reward) onToast?.('🎉 ได้รับสิทธิ์ต่อขนตาฟรี! ระบบรีเซ็ตสแตมป์แล้ว', 'success');
        else onToast?.('สแตมป์เพิ่มเรียบร้อย', 'success');

        // หยุดสแกนสักพักกันเด้งซ้ำ (เลือกอย่างใดอย่างหนึ่ง)
        // 1) เคลียร์ทันที
        // try { await (scanner as any).clear?.(); } catch {}
        // 2) หรือจะปล่อยให้สแกนต่อได้หลังคูลดาวน์ก็ได้ (แค่ปลด isProcessingRef ตอนท้าย)
      } catch (e: any) {
        onToast?.(e?.message ?? 'สแกนไม่สำเร็จ', 'error');
      } finally {
        // ปลดล็อกหลังคูลดาวน์เล็กน้อย
        setTimeout(() => { isProcessingRef.current = false; }, 800);
      }
    };

    scanner.render(onSuccess, () => { /* onFailure: เงียบไว้ */ });

    return () => {
      try { (scanner as any).clear?.(); } catch {}
    };
  }, []);

  return <div id="qr-reader" ref={divRef} style={{ width: 320 }} />;
}
