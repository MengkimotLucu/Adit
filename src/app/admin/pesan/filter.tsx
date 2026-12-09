import Link from "next/link";

export default function FilterStatus({ status, daftar }: { status?: string; daftar: readonly string[] }) {
  const semua = !status || !daftar.includes(status);
  return (
    <nav className="flex flex-wrap gap-1.5 text-xs" aria-label="Filter status">
      <Link
        href="/admin/pesan"
        aria-current={semua ? "page" : undefined}
        className={`h-8 rounded-full border px-3 leading-7 ${semua ? "border-ink-950/40 bg-ink-950 text-white" : "border-ink-950/12 text-ink-600 hover:border-ink-950/30"}`}
      >
        Semua
      </Link>
      {daftar.map((s) => {
        const on = status === s;
        return (
          <Link
            key={s}
            href={`/admin/pesan?status=${s}`}
            aria-current={on ? "page" : undefined}
            className={`h-8 rounded-full border px-3 capitalize leading-7 ${on ? "border-ink-950/40 bg-ink-950 text-white" : "border-ink-950/12 text-ink-600 hover:border-ink-950/30"}`}
          >
            {s}
          </Link>
        );
      })}
    </nav>
  );
}
