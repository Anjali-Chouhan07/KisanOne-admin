import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) => /^[a-zA-Z0-9._%+-]+@gmail\\.com$/.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!validateEmail(email)) {
      setError("Please enter a valid Gmail address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
    setLoading(false);
    onLogin({ email }); 
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-blue-50 p-6">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8"
      >
        <header className="mb-6 text-center">
          <div className="inline-flex items-center gap-3">
           <div className="w-12 h-12 rounded-full border-2 border-emerald-500 flex items-center justify-center bg-white shadow-sm">
      <img
        src="/src/assets/g2.png"
        alt="Kisan Admin Logo"
        className="w-10 h-10 object-contain"
      />
    </div>
            <div className="text-left">
              <h1 className="text-2xl font-bold text-slate-800">Admin Login</h1>
              <p className="text-sm text-slate-500">
                Use your Gmail and password to sign in
              </p>
            </div>
          </div>
        </header>

        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-600">Gmail</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@gmail.com"
              className="mt-2 block w-full rounded-xl border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-600">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-2 block w-full rounded-xl border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300"
            />
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 text-white font-medium shadow-md disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <p className="text-xs text-slate-500 text-center">
            By continuing you agree to our terms and privacy policy.
          </p>
        </div>
      </motion.form>
    </div>
  );
}
