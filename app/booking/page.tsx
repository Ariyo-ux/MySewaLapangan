"use client";

import { useState, useEffect, useCallback } from "react";

/* ── Time slots offered ─────────────────────────────────── */
const TIME_SLOTS = [
  "08:00-09:00",
  "09:00-10:00",
  "10:00-11:00",
  "11:00-12:00",
  "13:00-14:00",
  "14:00-15:00",
  "15:00-16:00",
  "16:00-17:00",
  "17:00-18:00",
  "19:00-20:00",
  "20:00-21:00",
  "21:00-22:00",
];

const MEMBERS = ["Ariyo", "Budi"];

/* ── Types ──────────────────────────────────────────────── */
interface BookingResult {
  success: boolean;
  message: string;
  sisaSaldo?: number;
}

/* ── Animated check / cross icons ───────────────────────── */
function CheckIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="10" />
      <path strokeLinecap="round" d="M12 6v6l4 2" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path strokeLinecap="round" d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a8.25 8.25 0 0116.5 0" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

/* ── Page ────────────────────────────────────────────────── */
export default function BookingPage() {
  const [nama, setNama] = useState("");
  const [jadwal, setJadwal] = useState("");
  const [jadwalList, setJadwalList] = useState<string[]>([]);
  const [result, setResult] = useState<BookingResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  /* fetch booked slots on mount */
  const fetchJadwal = useCallback(async () => {
    setFetching(true);
    try {
      const res = await fetch("/api/jadwal");
      const data = await res.json();
      setJadwalList(data.jadwal ?? []);
    } catch {
      /* silent */
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    fetchJadwal();
  }, [fetchJadwal]);

  /* submit booking */
  const handleBooking = async () => {
    if (!nama || !jadwal) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama, jadwal }),
      });
      const data: BookingResult = await res.json();
      setResult(data);

      if (data.success) {
        await fetchJadwal();
        setJadwal("");
      }
    } catch {
      setResult({ success: false, message: "Gagal menghubungi server." });
    } finally {
      setLoading(false);
    }
  };

  const isBooked = (slot: string) => jadwalList.includes(slot);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col">
      {/* ── Hero header ─────────────────────────────────── */}
      <header className="relative overflow-hidden">
        {/* glow blob */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[140px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 pt-14 pb-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wide uppercase mb-6">
            <BoltIcon />
            <span>Lapangan Futsal</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-emerald-200 to-emerald-400 bg-clip-text text-transparent">
            Booking Lapangan
          </h1>
          <p className="mt-3 text-slate-400 text-base sm:text-lg max-w-md mx-auto">
            Pilih member, pilih jadwal, dan langsung booking. Mudah &amp; cepat.
          </p>
        </div>
      </header>

      {/* ── Main content ────────────────────────────────── */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 pb-20 space-y-8">
        {/* ── Card: Member selection ────────────────────── */}
        <section className="rounded-2xl bg-white/[0.04] border border-white/[0.06] backdrop-blur-lg p-6 space-y-4 shadow-lg shadow-black/20">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm tracking-wide uppercase">
            <UserIcon />
            <span>Pilih Member</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {MEMBERS.map((m) => (
              <button
                key={m}
                onClick={() => setNama(m)}
                className={`
                  relative group rounded-xl px-5 py-4 text-left transition-all duration-200
                  border focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400
                  ${
                    nama === m
                      ? "bg-emerald-500/15 border-emerald-500/40 shadow-emerald-500/10 shadow-md"
                      : "bg-white/[0.03] border-white/[0.08] hover:border-emerald-500/30 hover:bg-emerald-500/5"
                  }
                `}
              >
                <span className="text-lg font-bold">{m}</span>
                <span className="block text-xs text-slate-400 mt-0.5">Member</span>
                {nama === m && (
                  <span className="absolute top-3 right-3 text-emerald-400">
                    <CheckIcon />
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* ── Card: Time‑slot picker ───────────────────── */}
        <section className="rounded-2xl bg-white/[0.04] border border-white/[0.06] backdrop-blur-lg p-6 space-y-4 shadow-lg shadow-black/20">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm tracking-wide uppercase">
            <CalendarIcon />
            <span>Pilih Jadwal</span>
          </div>

          {/* legend */}
          <div className="flex flex-wrap gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded bg-emerald-500/30 border border-emerald-500/50" />
              Tersedia
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded bg-rose-500/30 border border-rose-500/50" />
              Terisi
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded bg-emerald-500 border border-emerald-400" />
              Dipilih
            </span>
          </div>

          {fetching ? (
            <div className="flex items-center justify-center py-10 text-slate-500 text-sm gap-2">
              <span className="animate-spin inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
              Memuat jadwal…
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
              {TIME_SLOTS.map((slot) => {
                const booked = isBooked(slot);
                const selected = jadwal === slot;

                return (
                  <button
                    key={slot}
                    disabled={booked}
                    onClick={() => setJadwal(selected ? "" : slot)}
                    className={`
                      relative rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200
                      border focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400
                      ${
                        booked
                          ? "bg-rose-500/10 border-rose-500/20 text-rose-400/60 cursor-not-allowed line-through"
                          : selected
                            ? "bg-emerald-500 border-emerald-400 text-white shadow-lg shadow-emerald-500/25 scale-[1.04]"
                            : "bg-white/[0.03] border-white/[0.08] hover:border-emerald-500/40 hover:bg-emerald-500/10 text-slate-200"
                      }
                    `}
                  >
                    <span className="flex items-center justify-center gap-1.5">
                      <ClockIcon />
                      {slot}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* ── Booking button ───────────────────────────── */}
        <button
          onClick={handleBooking}
          disabled={!nama || !jadwal || loading}
          className={`
            w-full rounded-2xl py-4 text-base font-bold tracking-wide uppercase transition-all duration-200
            focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400
            ${
              !nama || !jadwal || loading
                ? "bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed"
                : "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:brightness-110 active:scale-[0.98]"
            }
          `}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="animate-spin inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full" />
              Memproses…
            </span>
          ) : (
            "Booking Sekarang"
          )}
        </button>

        {/* ── Result toast ─────────────────────────────── */}
        {result && (
          <div
            className={`
              rounded-2xl px-6 py-5 border backdrop-blur-lg transition-all duration-300 animate-[fadeSlideUp_0.35s_ease-out]
              ${
                result.success
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                  : "bg-rose-500/10 border-rose-500/30 text-rose-300"
              }
            `}
          >
            <p className="font-semibold text-base">{result.message}</p>
            {result.sisaSaldo !== undefined && (
              <p className="mt-1 text-sm opacity-80">
                Sisa saldo: <span className="font-mono font-bold">Rp{result.sisaSaldo.toLocaleString("id-ID")}</span>
              </p>
            )}
          </div>
        )}

        {/* ── Booked schedule list ─────────────────────── */}
        <section className="rounded-2xl bg-white/[0.04] border border-white/[0.06] backdrop-blur-lg p-6 space-y-4 shadow-lg shadow-black/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm tracking-wide uppercase">
              <CalendarIcon />
              <span>Jadwal Terisi</span>
            </div>
            <span className="text-xs text-slate-500 tabular-nums">
              {jadwalList.length} / {TIME_SLOTS.length} slot
            </span>
          </div>

          {jadwalList.length === 0 ? (
            <p className="text-sm text-slate-500 py-4 text-center">Belum ada jadwal yang terisi.</p>
          ) : (
            <ul className="space-y-2">
              {jadwalList.map((j, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/[0.06] px-4 py-3 text-sm"
                >
                  <span className="w-2 h-2 rounded-full bg-rose-400 shrink-0" />
                  <span className="font-mono text-slate-300">{j}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      {/* ── Inline keyframes for the result animation ── */}
      <style>{`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
