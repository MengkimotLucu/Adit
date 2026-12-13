"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabaseServer, adminUser, supabaseSiap } from "@/lib/supabase-server";
import { demoMasuk, demoKeluar, MODE_DEMO } from "@/lib/demo";

const ID_VALID = /^[a-zA-Z0-9-]{1,100}$/;
const STATUS_LEAD = ["baru", "dihubungi", "coverage_ok", "registrasi", "terpasang", "closing", "batal"] as const;

async function requireUser() {
  const user = await adminUser();
  if (!user) redirect("/admin");
  return supabaseServer();
}

export async function masuk(formData: FormData) {
  if (MODE_DEMO && process.env.NODE_ENV === "production") redirect("/admin?error=1");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (MODE_DEMO) {
    const ok = await demoMasuk(email, password);
    redirect(ok ? "/admin" : "/admin?error=1");
  }

  const supabase = await supabaseServer();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  redirect(error ? "/admin?error=1" : "/admin");
}

export async function keluar() {
  if (!supabaseSiap()) {
    await demoKeluar();
    redirect("/admin");
  }
  const supabase = await supabaseServer();
  await supabase.auth.signOut();
  redirect("/admin");
}

/** Di mode demo tidak ada DB: cukup segarkan tampilan. */
async function denganDB(kerja: (s: Awaited<ReturnType<typeof supabaseServer>>) => Promise<void>) {
  if (!supabaseSiap()) {
    revalidatePath("/admin");
    return;
  }
  const supabase = await requireUser();
  await kerja(supabase);
  revalidatePath("/admin");
  revalidatePath("/admin/pesan");
}

export async function ubahStatus(id: string, status: string, formData?: FormData) {
  if (!ID_VALID.test(id) || !(STATUS_LEAD as readonly string[]).includes(status)) return;
  const alasan = String(formData?.get("alasan") ?? "").trim().slice(0, 60);
  await denganDB(async (s) => {
    await s
      .from("leads")
      .update({
        status,
        ...(status === "batal" && alasan ? { alasan_batal: alasan } : {}),
        ...(status === "terpasang" ? { terpasang_at: new Date().toISOString() } : {}),
      })
      .eq("id", id);
  });
}

export async function hapusLead(id: string) {
  if (!ID_VALID.test(id)) return;
  await denganDB(async (s) => {
    await s.from("leads").delete().eq("id", id);
  });
}

export async function hapusPercakapan(id: string) {
  if (!supabaseSiap()) throw new Error("Supabase belum diset — mode demo tidak menyimpan chat.");
  if (!ID_VALID.test(id)) throw new Error("ID percakapan tidak valid.");
  const supabase = await requireUser();
  const { data, error } = await supabase
    .from("chat_messages")
    .delete()
    .eq("conversation_id", id)
    .select("id");
  if (error) throw new Error(`Hapus gagal: ${error.message}`);
  // RLS tanpa policy DELETE: Supabase balas sukses tapi tidak ada baris terhapus.
  if (!data?.length) throw new Error("Hapus gagal: tidak ada baris terhapus (cek policy RLS 'admin hapus chat').");
  revalidatePath("/admin/chat");
}

export async function simpanAkun(formData: FormData) {
  if (!supabaseSiap()) return;
  const supabase = await requireUser();
  const email = String(formData.get("email") ?? "").trim().slice(0, 200);
  const password = String(formData.get("password") ?? "");

  // ponytail: minimal 8 karakter gaya Supabase. Aturan menengah ditangani Supabase sendiri.
  if (password && password.length < 8) redirect("/admin/akun?error=pendek");
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) redirect("/admin/akun?error=gagal");
  if (!email && !password) redirect("/admin/akun");

  const { error } = await supabase.auth.updateUser({
    ...(email ? { email } : {}),
    ...(password ? { password } : {}),
  });
  redirect(error ? "/admin/akun?error=gagal" : "/admin/akun?ok=1");
}

export async function simpanPengaturan(formData: FormData) {
  if (!supabaseSiap()) return;
  const supabase = await requireUser();
  const wa = (v: FormDataEntryValue | null) => String(v ?? "").replace(/\D/g, "").slice(0, 20);
  const waPrimary = wa(formData.get("wa_primary"));
  const waSecondary = wa(formData.get("wa_secondary"));
  if (
    (waPrimary.length && !/^62\d{8,15}$/.test(waPrimary)) ||
    (waSecondary.length && !/^62\d{8,15}$/.test(waSecondary))
  )
    redirect("/admin/chatbot?error=wa");
  await supabase.from("settings").upsert(
    {
      id: 1,
      greeting: String(formData.get("greeting") ?? "").slice(0, 500),
      system_prompt: String(formData.get("system_prompt") ?? "").slice(0, 6000),
      wa_primary: waPrimary || undefined,
      wa_secondary: waSecondary || undefined,
      chatbot_aktif: formData.get("chatbot_aktif") === "on",
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" },
  );
  revalidatePath("/admin/chatbot");
}
