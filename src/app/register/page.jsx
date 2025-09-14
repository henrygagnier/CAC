"use client";

import { useState } from "react";
import Input from "@/components/UI/Input";
import Button from "@/components/UI/Button";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sign up failed");
      localStorage.setItem("token", data.token);
      window.location.href = "/"; // to dashboard/home
    } catch (e) {
      setErr(e.message || "Sign up failed");
    }
  }

  return (
      <div className="min-h-screen bg-[#0b1020] text-white flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl p-8 bg-white/5 border border-white/15 shadow-lg">
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="text-white/70 mt-1">Join the CivicAI Action Hub</p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <Input label="Email" value={email} onChange={(e)=>setEmail(e.target.value)} className="text-gray-900" />
            <Input label="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="text-gray-900" />
            {err && <div className="bg-red-600/15 text-red-200 border border-red-400/30 rounded-lg p-3">{err}</div>}
            <Button type="submit" className="w-full">Create account</Button>
          </form>
          <p className="mt-4 text-sm text-white/70">
            Already have an account? <a href="/login" className="text-indigo-300 underline">Sign in</a>
          </p>
        </div>
      </div>
  );
}
