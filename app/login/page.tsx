"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const supabase = createClient();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) return setMsg(error.message);

    router.push("/");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1f19] p-4">
      <form onSubmit={signIn} className="bg-white p-6 rounded-2xl w-full max-w-sm space-y-4">
       <h1 className="text-xl font-semibold text-green-800">
  HAR Büro Operasyon
</h1>
        <p className="text-sm text-gray-500">Giriş yapın</p>

        <input
  className="w-full border border-gray-300 p-3 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600"
  placeholder="E-posta"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

<input
  type="password"
  className="w-full border border-gray-300 p-3 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600"
  placeholder="Şifre"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>

        {msg && <p className="text-red-600 text-sm">{msg}</p>}

        <button className="w-full bg-black text-white p-2 rounded-lg">
          Giriş Yap
        </button>
      </form>
    </div>
  );
}