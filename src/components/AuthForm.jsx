"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { FaGoogle } from "react-icons/fa6";
import { authClient } from "@/lib/auth-client";

const input = "w-full border border-line bg-surface px-3 py-2 text-sm";

export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const redirect = useSearchParams().get("redirect");
  // শুধু নিজের site-এর path নেওয়া হবে
  const target = redirect && /^\/(?![\/\\])/.test(redirect) ? redirect : "/";
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { name, email, image, password } = Object.fromEntries(new FormData(e.target));

    if (isRegister && !/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(password)) {
      return setError("Password needs an uppercase letter, a lowercase letter and at least 6 characters.");
    }

    const result = isRegister
      ? await authClient.signUp.email({ name, email, image, password })
      : await authClient.signIn.email({ email, password });

    if (result.error) {
      setError(result.error.message);
      return toast.error(result.error.message);
    }

    toast.success(isRegister ? "Account created. Please log in." : "Logged in");
    router.push(isRegister ? "/login" : target);
  };

  const handleGoogle = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: isRegister ? "/" : target,
    });
    if (error) toast.error(error.message);
  };

  return (
    <div className="mx-auto max-w-md rounded-xl border border-line bg-surface p-6">
      <h1 className="mb-5 font-heading text-3xl font-semibold">{isRegister ? "Register" : "Login"}</h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        {isRegister && (
          <>
            <input name="name" placeholder="Name" required className={input} />
            <input name="image" type="url" placeholder="Photo URL" required className={input} />
          </>
        )}
        <input name="email" type="email" placeholder="Email" required className={input} />
        <input name="password" type="password" placeholder="Password" required className={input} />
        {!isRegister && (
          <button type="button" onClick={() => toast("Password reset is not available yet.")} className="text-sm underline">
            Forgot password?
          </button>
        )}
        {error && <p className="text-sm text-stamp">{error}</p>}
        <button className="w-full bg-marigold py-2.5 text-sm font-semibold text-navy">
          {isRegister ? "Register" : "Login"}
        </button>
      </form>

      <button onClick={handleGoogle} className="mt-3 flex w-full items-center justify-center gap-2 border border-ink py-2.5 text-sm font-semibold">
        <FaGoogle /> Continue with Google
      </button>

      <p className="mt-4 text-center text-sm">
        {isRegister ? "Already have an account? " : "New here? "}
        <Link href={isRegister ? "/login" : "/register"} className="font-semibold underline">
          {isRegister ? "Login" : "Register"}
        </Link>
      </p>
    </div>
  );
}
