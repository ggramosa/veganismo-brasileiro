"use client";

import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/browser";

export default function SignOut() {
  const router = useRouter();
  return (
    <a href="/admin/entrar" onClick={async (e) => {
      e.preventDefault();
      await supabaseBrowser().auth.signOut();
      router.replace("/admin/entrar");
      router.refresh();
    }}>Sair</a>
  );
}
