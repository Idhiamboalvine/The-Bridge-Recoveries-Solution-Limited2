import React, { useState } from "react";

export default function App() {
  const name = "The Bridge Recoveries Solutions Limited";
  const [form, setForm] = useState({ name:"", phone:"", service:"", message:"" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.service) return alert("Fill all fields");

    const number = import.meta.env.VITE_WHATSAPP_NUMBER || "254723914683";
    const text = encodeURIComponent(`Name:${form.name}\nPhone:${form.phone}\nService:${form.service}`);
    window.location.href = `https://wa.me/${number}?text=${text}`;
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-900 text-white p-6 text-center">
        <h1>{name}</h1>
      </header>

      <form onSubmit={submit} className="p-10 space-y-4">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name"/>
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone"/>
        <select name="service" value={form.service} onChange={handleChange}>
          <option value="">Select</option>
          <option>Relocation</option>
        </select>
        <button>Send</button>
      </form>
    </div>
  );
}