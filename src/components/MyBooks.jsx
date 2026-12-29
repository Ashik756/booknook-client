"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { api, uploadImage } from "@/lib/api";
import Image from "next/image";

const input = "mt-1 w-full border border-line bg-surface px-3 py-2 text-sm font-normal";
const label = "block text-sm font-semibold";
const overlay = "fixed inset-0 z-30 grid place-items-center overflow-y-auto bg-black/50 p-4";
const box = "w-full max-w-lg rounded-xl border border-line bg-surface p-6";
const outline = "border border-ink px-4 py-2 text-sm font-semibold";

export default function MyBooks() {
  const { data: session } = authClient.useSession();
  const email = session?.user.email;
  const [books, setBooks] = useState(null);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!email) return;
    api(`/books?email=${encodeURIComponent(email)}`, "GET")
      .then(setBooks)
      .catch((error) => {
        toast.error(error.message);
        setBooks([]);
      });
  }, [email]);

  if (!books) return <span className="loading loading-spinner loading-lg mx-auto block" />;

  const handleUpdate = async (e) => {
    e.preventDefault();
    const { cover, ...changes } = Object.fromEntries(new FormData(e.target));
    changes.totalCopies = Number(changes.totalCopies);
    setBusy(true);
    try {
      if (cover.size > 0) changes.image = await uploadImage(cover);
      await api(`/books/${editing._id}`, "PATCH", changes);

      const updated = await api(`/books/${editing._id}`, "GET");
      setBooks(books.map((b) => (b._id === updated._id ? updated : b)));
      setEditing(null);
      toast.success("Book updated");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    try {
      await api(`/books/${deleting._id}`, "DELETE");
      setBooks(books.filter((b) => b._id !== deleting._id));
      setDeleting(null);
      toast.success("Book deleted");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-3xl font-semibold">My Books</h1>
          <p className="text-sm text-muted">Books you have shared with the neighbourhood library.</p>
        </div>
        <Link href="/add-book" className="bg-marigold px-6 py-3 text-sm font-semibold text-navy">Add Book</Link>
      </div>

      {books.length === 0 && <p className="text-muted">You have not added any books yet.</p>}

      <div className="space-y-3">
        {books.map((book) => (
          <div key={book._id} className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 sm:flex-row sm:items-center">
            <Image width={400} height={600} src={book.image} alt={book.title} className="h-20 w-15 object-cover" />
            <div className="flex-1">
              <h3 className="font-heading font-semibold">{book.title}</h3>
              <p className="text-sm text-muted">{book.author} · {book.category} · {book.availableCopies} available</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditing(book)} className={outline}>Edit</button>
              <button onClick={() => setDeleting(book)} className="bg-stamp px-4 py-2 text-sm font-semibold text-white">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className={overlay}>
          <form onSubmit={handleUpdate} className={`${box} space-y-3`}>
            <h2 className="font-heading text-2xl font-semibold">Edit Book</h2>
            <label className={label}>Book title<input name="title" defaultValue={editing.title} required className={input} /></label>
            <label className={label}>Author name<input name="author" defaultValue={editing.author} required className={input} /></label>
            <label className={label}>
              Category
              <select name="category" defaultValue={editing.category} className={input}>
                {["Fiction", "Science", "History", "Kids", "Others"].map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className={label}>Total copies<input name="totalCopies" type="number" min="1" defaultValue={editing.totalCopies} required className={input} /></label>
            <label className={label}>New cover (optional)<input name="cover" type="file" accept="image/*" className={input} /></label>
            <label className={label}>Short description<textarea name="description" rows="3" defaultValue={editing.description} required className={input} /></label>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} disabled={busy} className={outline}>Cancel</button>
              <button disabled={busy} className="bg-marigold px-4 py-2 text-sm font-semibold text-navy">{busy ? "Saving..." : "Save Changes"}</button>
            </div>
          </form>
        </div>
      )}

      {deleting && (
        <div className={overlay}>
          <div className={box}>
            <h2 className="font-heading text-2xl font-semibold">Delete “{deleting.title}”?</h2>
            <p className="my-3 text-sm">This removes the book from BookNook permanently.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setDeleting(null)} disabled={busy} className={outline}>Cancel</button>
              <button onClick={handleDelete} disabled={busy} className="bg-stamp px-4 py-2 text-sm font-semibold text-white">Delete Book</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
