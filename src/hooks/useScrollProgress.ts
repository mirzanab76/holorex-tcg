import { useEffect, useRef, type MutableRefObject, type RefObject } from "react";

const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

/**
 * Menghitung "fokus" (0 → 1) berdasarkan seberapa dekat pusat elemen target
 * (Showcase Section) dengan pusat viewport.
 *
 * - Bernilai 1 saat Showcase tepat di tengah layar (kartu paling besar & berputar penuh).
 * - Memudar ke 0 saat Showcase jauh di atas/bawah viewport.
 *
 * Dengan begitu kartu HANYA membesar di sekitar Showcase, lalu MENGECIL kembali
 * pada section sebelum maupun sesudahnya (tidak tetap besar sampai akhir).
 */
export const useScrollProgress = (
  targetRef: RefObject<HTMLElement>
): MutableRefObject<number> => {
  const progress = useRef<number>(0);

  useEffect(() => {
    const update = (): void => {
      const target = targetRef.current;
      if (!target) {
        progress.current = 0;
        return;
      }
      const rect = target.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const targetCenter = rect.top + rect.height / 2;
      const falloff = window.innerHeight; // jarak peluruhan = 1 tinggi layar
      const focus = clamp(1 - Math.abs(targetCenter - viewportCenter) / falloff, 0, 1);
      progress.current = focus;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetRef]);

  return progress;
};
