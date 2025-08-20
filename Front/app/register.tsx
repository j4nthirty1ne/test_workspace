"use client";
import { useState } from "react";

export default function RegisterPage() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    userType: "user"
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    const res = await fetch("http://localhost:8080/api/v1/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      setSuccess("Registration successful! You can now login.");
      setForm({ username: "", email: "", password: "", firstName: "", lastName: "", userType: "user" });
    } else {
      setError("Registration failed");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <form className="w-80 p-6 bg-white rounded shadow" onSubmit={handleRegister}>
        <h2 className="text-xl font-bold mb-4">Register</h2>
        <input type="text" name="username" placeholder="Username" value={form.username} onChange={handleChange} className="w-full mb-2 p-2 border rounded" required />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full mb-2 p-2 border rounded" required />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} className="w-full mb-2 p-2 border rounded" required />
        <input type="text" name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} className="w-full mb-2 p-2 border rounded" required />
        <input type="text" name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} className="w-full mb-4 p-2 border rounded" required />
        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded">Register</button>
        {error && <div className="text-red-500 mt-2">{error}</div>}
        {success && <div className="text-green-600 mt-2">{success}</div>}
      </form>
    </div>
  );
}
