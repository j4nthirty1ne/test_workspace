"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { useEffect } from "react";
export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const body = new URLSearchParams();
    body.append("username", username);
    body.append("password", password);
    const res = await fetch("http://localhost:8081/api/v1/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString()
    });
    if (res.ok) {
      const userData = await res.json();
      localStorage.setItem("user", JSON.stringify(userData));
      router.push("/");
    } else {
      setError("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg">
        <h2 className="text-3xl font-extrabold text-center text-green-700 mb-6 tracking-tight">Login to your account</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input type="text" name="username" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" required />
          <input type="password" name="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" required />
          <button type="submit" className="w-full py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow transition">Login</button>
          {error && <div className="text-red-500 text-center text-sm">{error}</div>}
        </form>
        <div className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <a href="/register" className="text-green-600 hover:underline font-semibold">Register</a>
        </div>
      </div>
    </div>
  );
}
