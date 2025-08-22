"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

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
      const data = await res.json();
      if (data && data.id) {
  setUser(data);
  localStorage.setItem("user", JSON.stringify(data));
  router.push("/"); // Route to main page
      } else {
        setError("Invalid credentials");
      }
    } else {
      setError("Login failed");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <form className="w-80 p-6 bg-white rounded shadow" onSubmit={handleLogin}>
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
        {error && <div className="text-red-500 mt-2">{error}</div>}
        {user && <div className="text-green-600 mt-2">Welcome, {user.username}!</div>}
      </form>
    </div>
  );
}
   