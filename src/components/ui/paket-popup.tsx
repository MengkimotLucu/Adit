"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { rupiah, site, wa, type Paket } from "@/lib/site";

const MAX = 1000;
const ARC = Math.PI * 100; // setengah lingkaran r=100
const SPEED_MS = 1600;

/** Kursor gauge 0–1000 Mbps. Dipakai kartu (mini) dan popup (besar). */
export function Speedometer({ mbps, className = "", label = true, gelap = false }: { mbps: number; className?: string; label?: boolean; gelap?: boolean }) {
  const f = Math.min(1, mbps / MAX);
  return (
    <svg viewBox="0 0 320 170" className={className} role="img" aria-label={`${mbps} Mbps`}>
      <defs>
        <linearGradient id="spdG" x1="0" x2="1">
          <stop offset="0" stopColor="#05a986" />
          <stop offset="1" stopColor="#3e80c1" />
        </linearGradient>
      </defs>
      <path d="M60 140 A100 100 0 0 1 260 140" fill="none" stroke={gelap ? "rgba(255,255,255,.18)" : "#e2eaf8"} strokeWidth="16" strokeLinecap="round" />
      <path
        d="M60 140 A100 100 0 0 1 260 140"
        fill="none"
        stroke="url(#spdG)"
        strokeWidth="16"
        strokeLinecap="round"
        strokeDasharray={ARC.toFixed(1)}
        strokeDashoffset={(ARC * (1 - f)).toFixed(1)}
      />
      <g style={{ transformOrigin: "160px 140px", transform: `rotate(${-90 + 180 * f}deg)` }}>
        <line x1="160" y1="140" x2="160" y2="62" stroke={gelap ? "#fff" : "#0f2a55"} strokeWidth="4" strokeLinecap="round" />
        <circle cx="160" cy="140" r="8" fill={gelap ? "#fff" : "#0f2a55"} />
      </g>
      {label && (
        <>
          <text x="160" y="118" textAnchor="middle" fontSize="40" fontWeight="900" fill={gelap ? "#fff" : "#0f2a55"}>{mbps}</text>
          <text x="160" y="141" textAnchor="middle" fontSize="14" fontWeight="700" fill={gelap ? "#b3d335" : "#6d8fbf"}>Mbps</text>
        </>
      )}
    </svg>
  );
}

/**
 * Popup paket: harness speed meter → detail paket. Harga & tombol WA dari kartu.
 * ponytail: satu popup global di layout; tambah animasi per paket kalau perlu pameran.
 */
const Ctx = createContext<(p: Paket) => void>(() => {});
export const usePaketPopup = () => useContext(Ctx);

export function PaketPopup({ children }: { children: React.ReactNode }) {
  const [paket, setPaket] = useState<Paket | null>(null);
  const [fase, setFase] = useState<"speed" | "detail">("speed");
  const [nilai, setNilai] = useState(0);
  const [caption, setCaption] = useState("");
  const raf = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const tutupRef = useRef<HTMLButtonElement>(null);

  const buka = useCallback((p: Paket) => {
    setPaket(p);
    setFase("speed");
    setNilai(0);
    setCaption("");
  }, []);

  useEffect(() => {
    if (!paket) return;
    document.body.style.overflow = "hidden";
    const bersih = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      cancelAnimationFrame(raf.current);
    };
    const tunda = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));
    const anim = (dari: number, ke: number, ms: number, selesai: () => void) => {
      const t0 = performance.now();
      const tick = (n: number) => {
        const p = Math.min(1, (n - t0) / ms);
        const e = 1 - Math.pow(1 - p, 3);
        setNilai(Math.round(dari + (ke - dari) * e));
        if (p < 1) raf.current = requestAnimationFrame(tick);
        else selesai();
      };
      raf.current = requestAnimationFrame(tick);
    };

    const keDetail = () => setFase("detail");
    const teruskan = () =>
      paket.mbps >= 250 && paket.mbps < 1000 ? (() => {
        const dari = paket.mbps === 250 ? 100 : paket.mbps - 100;
        setCaption(`Kecepatan standar ${dari} Mbps...`);
        anim(0, dari, 800, () => {
          tunda(() => {
            setCaption("Speed Booster aktif!");
            anim(dari, paket.mbps, 900, () => {
              setCaption(`Naik jadi ${paket.mbps} Mbps dengan Speed Booster!`);
              tunda(keDetail, 700);
            });
          }, 250);
        });
      })() : (() => {
        setCaption(paket.mbps >= 1000 ? "Mengukur kecepatan gigabit..." : "Mengukur kecepatan internet...");
        anim(0, paket.mbps, SPEED_MS, () => {
          setCaption(paket.mbps >= 1000 ? "Hingga 1 Gbps. Kelas Gigabit!" : `Hingga ${paket.mbps} Mbps. Ngebut!`);
          tunda(keDetail, 700);
        });
      })();
    // Caption awal + animasi ditunda 1 frame supaya setState tidak memicu cascading render di effect.
    raf.current = requestAnimationFrame(teruskan);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPaket(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      bersih();
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [paket]);

  useEffect(() => {
    if (fase === "detail") tutupRef.current?.focus();
  }, [fase]);

  const lewati = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    cancelAnimationFrame(raf.current);
    if (paket) setNilai(paket.mbps);
    setFase("detail");
  };

  const p = paket;
  const alasan = p ? `Halo, saya tertarik ${p.nama} ${p.mbps} Mbps di Bandung. Apakah bisa dipasang di area saya?` : "";
  const pesan = (t: string) => wa(site.wa1, t);
  const chips = p
    ? [
        ["Bisa dipasang di area saya?", "Halo, saya tertarik koneksi XL Home. Apakah bisa dipasang di area saya? Alamat saya: "],
        ["Kapan bisa dipasang?", `Halo, kalau saya ambil ${p.nama} ${p.mbps} Mbps, paling cepat kapan bisa dipasang?`],
        ["Total biaya awal?", `Halo, untuk ${p.nama} ${p.mbps} Mbps, berapa total biaya awal (instalasi + tagihan pertama)?`],
        ["Cukup buat berapa HP?", `Halo, ${p.nama} ${p.mbps} Mbps cukup untuk berapa perangkat di rumah? Kebutuhan saya: `],
        ["Ada promo?", `Halo, untuk ${p.nama} ${p.mbps} Mbps ada promo atau diskon yang berlaku hari ini?`],
      ]
    : [];

  return (
    <Ctx.Provider value={buka}>
      {children}
      {p && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/70 p-2.5 backdrop-blur-sm sm:p-4"
          onClick={(e) => e.target === e.currentTarget && setPaket(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Detail paket ${p.nama}`}
        >
          {fase === "speed" ? (
            <div className="flex w-full max-w-sm flex-col items-center text-center text-white" aria-live="polite">
              <Speedometer mbps={nilai} className="w-[min(300px,78vw)]" label={false} />
              <div className="-mt-10 flex items-baseline gap-2 tnum">
                <span className="text-6xl font-black leading-none">{nilai}</span>
                <span className="text-xl font-bold text-xl-lime-deep">Mbps</span>
              </div>
              <p className="mt-2 text-[15px] font-bold">{caption || "Mengukur kecepatan internet..."}</p>
              <button type="button" onClick={lewati} className="mt-4 rounded-full border border-white/40 px-4 py-1.5 text-xs font-semibold">
                Lewati
              </button>
            </div>
          ) : (
            <div
              data-lenis-prevent
              className="relative max-h-[85dvh] w-full max-w-[520px] overflow-y-auto overscroll-contain rounded-3xl bg-white shadow-2xl"
              style={{ animation: "naik .35s cubic-bezier(.2,.9,.3,1.1) both" }}
            >
              <button
                ref={tutupRef}
                type="button"
                onClick={() => setPaket(null)}
                aria-label="Tutup"
                className="absolute right-2.5 top-2.5 z-10 grid size-9 place-items-center rounded-full bg-white/95 text-xl text-ink-950 shadow"
              >
                ×
              </button>

              <div className="card-navy px-5 pb-5 pt-6 text-center text-white">
                <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-ink-950">
                  {p.nama.split(" ")[0].toUpperCase()}
                </span>
                <h3 className="mt-2 text-[22px] font-extrabold">{p.nama}</h3>
                <p className="text-[13px] opacity-90">Internet rumah XL Home · Bandung Raya</p>
                <Speedometer mbps={p.mbps} gelap className="mx-auto mt-2 w-full max-w-[280px]" />
              </div>

              <div className="px-5 pb-6 pt-4">
                <div className="flex flex-wrap items-baseline gap-2">
                  <b className="text-[28px] font-black text-ink-800 tnum">
                    {rupiah(p.harga)}
                    <span className="text-sm font-semibold">{p.lama}</span>
                  </b>
                  {p.hargaSebelumPpn && (
                    <span className="rounded-md bg-paper px-2 py-0.5 text-xs font-medium text-ink-600 tnum">
                      sebelum PPN {rupiah(p.hargaSebelumPpn)}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[13px] text-ink-500">Harga setelah PPN · {p.instalasi}</p>

                <div className="mt-3 rounded-xl bg-paper-2 px-3 py-2.5 text-[13.5px] leading-relaxed text-ink-800">{p.untuk}</div>

                <p className="mb-2 mt-4 text-[13px] font-extrabold text-ink-950">Spesifikasi singkat</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    [p.mbps >= 1000 ? "1 Gbps" : `${p.mbps} Mbps`, "Kecepatan hingga"],
                    [p.perangkat, "Perangkat terhubung"],
                    ["Tanpa FUP", "Kuota bulanan"],
                    [p.instalasi, "Biaya instalasi"],
                  ].map(([v, k]) => (
                    <div key={k} className="rounded-xl bg-paper-2 px-3 py-2.5 text-[13px] text-ink-800">
                      <b className="block text-sm text-ink-950">{v}</b>
                      {k}
                    </div>
                  ))}
                </div>

                <p className="mb-2 mt-4 text-[13px] font-extrabold text-ink-950">Cocok untuk</p>
                <ul className="grid gap-1 text-[13.5px] text-ink-800">
                  {(p.untuk + ", " + p.perangkat).split(", ").map((x) => (
                    <li key={x} className="flex items-start gap-2">
                      <span className="mt-0.5 grid size-[17px] shrink-0 place-items-center rounded-full bg-xl-teal text-[11px] font-extrabold text-white">✓</span>
                      {x}
                    </li>
                  ))}
                </ul>

                <p className="mb-2 mt-4 text-[13px] font-extrabold text-ink-950">Bingung mau tanya apa? Tap salah satu, otomatis terkirim ke WA</p>
                <div className="flex flex-wrap gap-2">
                  {chips.map(([t, isi]) => (
                    <a
                      key={t}
                      href={pesan(isi)}
                      target="_blank"
                      rel="noopener"
                      className="rounded-full border-[1.5px] border-[#25d366] px-3.5 py-1.5 text-[13.5px] font-bold text-[#0e7a3f] hover:bg-[#25d366] hover:text-[#073b1d]"
                    >
                      {t}
                    </a>
                  ))}
                </div>

                <a
                  href={pesan(alasan)}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 flex items-center justify-center rounded-xl bg-[#128c4a] py-3.5 text-[15.5px] font-extrabold text-white hover:bg-[#0e7a3f]"
                >
                  Pilih Paket &amp; Chat WA Sales
                </a>
                <p className="mt-2.5 text-center text-[11.5px] leading-relaxed text-ink-500">
                  *Harga mengikuti promo XL Home dan bisa berubah. Kecepatan bersifat &quot;hingga&quot;. Gratis cek area.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </Ctx.Provider>
  );
}
