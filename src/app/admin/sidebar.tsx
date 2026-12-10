"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BarChart3, MessagesSquare, MapPinned, Bot, LogOut, Menu, X, ExternalLink, UserCog } from "lucide-react";

const GROUPS = [
  {
    label: "Operasional",
    items: [
      { href: "/admin", label: "Ringkasan", icon: BarChart3 },
      { href: "/admin/chat", label: "Percakapan", icon: MessagesSquare },
      { href: "/admin/pesan", label: "Lead", icon: MapPinned },
      { href: "/admin/prospek", label: "Prospek OSM", icon: MapPinned },
    ],
  },
  {
    label: "Pengaturan",
    items: [
      { href: "/admin/chatbot", label: "Chatbot", icon: Bot },
      { href: "/admin/akun", label: "Akun admin", icon: UserCog },
    ],
  },
];

export default function Sidebar({ email, keluar }: { email: string; keluar: () => Promise<void> }) {
  const path = usePathname();
  const [buka, setBuka] = useState(false);

  const aktif = (href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));

  return (
    <>
      <button
        type="button"
        onClick={() => setBuka(true)}
        aria-label="Buka navigasi"
        className="fixed left-3 top-3 z-40 grid size-10 place-items-center rounded-lg border border-ink-950/10 bg-white text-ink-950 shadow-sm lg:hidden"
      >
        <Menu size={18} />
      </button>

      {buka && (
        <div className="fixed inset-0 z-40 bg-ink-950/40 lg:hidden" onClick={() => setBuka(false)} aria-hidden />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col border-r border-ink-950/10 bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          buka ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center gap-2 px-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/xl-home.svg" alt="XL Home" className="h-4 w-auto" width={248} height={72} />
          <span className="text-[11px] font-medium uppercase tracking-wide text-ink-400">Admin</span>
          <button
            type="button"
            onClick={() => setBuka(false)}
            aria-label="Tutup navigasi"
            className="ml-auto grid size-8 place-items-center rounded-md text-ink-600 lg:hidden"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-2" aria-label="Navigasi admin">
          {GROUPS.map((g) => (
            <div key={g.label} className="mb-5">
              <p className="px-2.5 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-400">
                {g.label}
              </p>
              <ul className="space-y-0.5">
                {g.items.map(({ href, label, icon: Icon }) => {
                  const on = aktif(href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={() => setBuka(false)}
                        aria-current={on ? "page" : undefined}
                        className={`flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm transition-colors ${
                          on ? "bg-ink-950/6 font-medium text-ink-950" : "text-ink-600 hover:bg-ink-950/4 hover:text-ink-950"
                        }`}
                      >
                        <Icon size={16} strokeWidth={1.8} className={on ? "text-ink-800" : "text-ink-400"} />
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-ink-950/8 p-3">
          <a
            href="/"
            target="_blank"
            rel="noopener"
            className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-xs text-ink-600 hover:bg-ink-950/4"
          >
            <ExternalLink size={14} strokeWidth={1.8} className="text-ink-400" />
            Lihat situs
          </a>
          <div className="mt-1 flex items-center gap-2 px-2.5 py-2">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink-950 text-[10px] font-semibold uppercase text-white">
              {email.slice(0, 2)}
            </span>
            <span className="min-w-0 flex-1 truncate text-[11px] text-ink-500" title={email}>
              {email}
            </span>
            <form action={keluar}>
              <button
                type="submit"
                aria-label="Keluar"
                title="Keluar"
                className="grid size-7 place-items-center rounded-md text-ink-400 hover:bg-ink-950/5 hover:text-red-700"
              >
                <LogOut size={14} strokeWidth={1.8} />
              </button>
            </form>
          </div>
        </div>
      </aside>
    </>
  );
}
