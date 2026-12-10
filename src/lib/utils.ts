// ponytail: pengganti clsx+tailwind-merge. Kalau konflik kelas mulai banyak, ganti ke tailwind-merge.
export const cn = (...kelas: Array<string | false | null | undefined>) => kelas.filter(Boolean).join(" ");
