"use client";
import { useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [user, setUser] = useState<any>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch(
      `http://localhost:8080/api/v1/users/login?username=${username}&password=${password}`,
      { method: "POST" }
    );
    if (res.ok) {
      const data = await res.json();
      if (data && data.id) {
        setUser(data);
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
