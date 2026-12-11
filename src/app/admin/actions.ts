"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabaseServer, adminUser, supabaseSiap } from "@/lib/supabase-server";
import { demoMasuk, demoKeluar, MODE_DEMO } from "@/lib/demo";

async function requireUser() {
  const user = await adminUser();
  if (!user) redirect("/admin");
  return supabaseServer();
}

export async function masuk(formData: FormData) {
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
  await denganDB(async (s) => {
    await s.from("leads").delete().eq("id", id);
  });
}

export async function hapusPercakapan(id: string) {
  if (!supabaseSiap() || !/^[a-zA-Z0-9-]{1,100}$/.test(id)) return;  const supabase = await requireUser();
  await supabase.from("chat_messages").delete().eq("conversation_id", id);
  revalidatePath("/admin/chat");
}

export async function simpanAkun(formData: FormData) {
  if (!supabaseSiap()) return;
  const supabase = await requireUser();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  // ponytail: minimal 8 karakter gaya Supabase. Aturan menengah ditangani Supabase sendiri.
  if (password && password.length < 8) redirect("/admin/akun?error=pendek");
  if (!email && !password) redirect("/admin/akun");

  const { error } = await supabase.auth.updateUser({
    ...(email ? { email } : {}),
    ...(password ? { password } : {}),
  });
  redirect(error ? "/admin/akun?error=gagal" : "/admin/akun?ok=1");
}

export async function simpanPengaturan(formData: FormData) {  if (!supabaseSiap()) return;
  const supabase = await requireUser();
  await supabase.from("settings").upsert(
    {
      id: 1,
      greeting: String(formData.get("greeting") ?? "").slice(0, 500),
      system_prompt: String(formData.get("system_prompt") ?? "").slice(0, 6000),
      wa_primary: String(formData.get("wa_primary") ?? "").slice(0, 20),
      wa_secondary: String(formData.get("wa_secondary") ?? "").slice(0, 20),
      chatbot_aktif: formData.get("chatbot_aktif") === "on",
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" },
  );
  revalidatePath("/admin/chatbot");
}
