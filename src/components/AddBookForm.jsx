"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { api, uploadImage } from "@/lib/api";

const input = "mt-1 w-full border border-line bg-surface px-3 py-2 text-sm font-normal";
const label = "block text-sm font-semibold";

export default function AddBookForm() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [saving, setSaving] = useState(false);

  if (isPending) return <span className="loading loading-spinner loading-lg mx-auto block" />;
  const user = session?.user;
  if (!user) return <p className="text-center">Please log in to add a book.</p>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { cover, ...book } = Object.fromEntries(new FormData(e.target));
    setSaving(true);
    try {
      const image = await uploadImage(cover);
      await api("/books", "POST", { ...book, image, addedByName: user.name, addedByEmail: user.email });
      toast.success("Book added");
      router.push("/books");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-4 rounded-xl border border-line bg-surface p-6">
      <div>
        <h1 className="font-heading text-3xl font-semibold">Add a Book</h1>
        <p className="text-sm text-muted">Share a book from your home shelf with the neighbourhood.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>Book title<input name="title" required className={input} /></label>
        <label className={label}>Author name<input name="author" required className={input} /></label>
        <label className={label}>
          Category
          <select name="category" className={input}>
            {["Fiction", "Science", "History", "Kids", "Others"].map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className={label}>Total copies<input name="totalCopies" type="number" min="1" defaultValue="1" required className={input} /></label>
      </div>

      <label className={label}>Cover image<input name="cover" type="file" accept="image/*" required className={input} /></label>
      <label className={label}>Short description<textarea name="description" rows="3" required className={input} /></label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>Your name<input value={user.name} readOnly className={`${input} opacity-70`} /></label>
        <label className={label}>Your email<input value={user.email} readOnly className={`${input} opacity-70`} /></label>
      </div>

      <button disabled={saving} className="bg-marigold px-6 py-3 text-sm font-semibold text-navy disabled:opacity-60">
        {saving ? "Adding..." : "Add Book"}
      </button>
    </form>
  );
}
