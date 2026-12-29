"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import Image from "next/image";

export default function BookDetails() {
    const { id } = useParams();
    const router = useRouter();
    const { data: session } = authClient.useSession();
    const [book, setBook] = useState(null);
    const [error, setError] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        api(`/books/${id}`, "GET").then(setBook).catch((e) => setError(e.message));
    }, [id]);

    if (error) return <p className="text-center text-stamp">{error}</p>;
    if (!book) return <span className="loading loading-spinner loading-lg mx-auto block" />;

    const openModal = () => {
        if (!session) return router.push(`/login?redirect=/books/${id}`);
        setDueDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toDateString());
    };

    const handleBorrow = async (e) => {
        e.preventDefault();
        setBusy(true);
        try {
            await api("/borrows", "POST", { bookId: id });
            setBook({ ...book, availableCopies: book.availableCopies - 1 });
            setDueDate("");
            toast.success("Book borrowed");
        } catch (err) {
            toast.error(err.message);
        } finally {
            setBusy(false);
        }
    };

    const available = book.availableCopies > 0;
    const isOwner = session?.user.email === book.addedByEmail;
    const input = "mt-1 w-full border border-line bg-paper px-3 py-2 text-sm";

    return (
        <div className="grid gap-8 rounded-xl border border-line bg-surface p-6 md:grid-cols-[280px_1fr]">
            <Image width={400} height={600} src={book.image} alt={book.title} className="aspect-3/4 w-full object-cover" />
            <div className="space-y-3">
                <p className="text-xs font-semibold">{book.category} · {available ? `${book.availableCopies} copies available` : "No copies left"}</p>
                <h1 className="font-heading text-3xl font-semibold">{book.title}</h1>
                <p className="text-muted">by {book.author}</p>
                <p>{book.description}</p>
                <p className="border-t border-line pt-3 text-sm">Added by {book.addedByName}</p>
                <button onClick={openModal} disabled={!available || isOwner} className="bg-marigold px-6 py-3 text-sm font-semibold text-navy disabled:opacity-50">
                    {isOwner ? "This is your book" : available ? "Borrow This Book" : "Not Available"}
                </button>
            </div>

            {dueDate && (
                <div className="fixed inset-0 z-30 grid place-items-center bg-black/50 p-4">
                    <form onSubmit={handleBorrow} className="w-full max-w-md space-y-3 rounded-xl bg-cream p-6">
                        <h2 className="font-heading text-2xl font-semibold">Date Due Slip</h2>
                        <span className="inline-block -rotate-2 border-2 border-stamp px-2 py-1 text-xs font-semibold text-stamp">{dueDate}</span>
                        <label className="block text-sm font-semibold">Borrower name<input readOnly value={session?.user.name ?? ""} className={input} /></label>
                        <label className="block text-sm font-semibold">Borrower email<input readOnly value={session?.user.email ?? ""} className={input} /></label>
                        <div className="flex justify-end gap-2">
                            <button type="button" onClick={() => setDueDate("")} disabled={busy} className="border border-ink px-4 py-2 text-sm font-semibold">Cancel</button>
                            <button disabled={busy} className="bg-marigold px-4 py-2 text-sm font-semibold text-navy">Confirm Borrow</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}