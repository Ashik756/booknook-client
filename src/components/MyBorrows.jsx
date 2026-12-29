"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import Image from "next/image";

const date = (value) => new Date(value).toDateString();

export default function MyBorrows() {
  const { data: session } = authClient.useSession();
  const email = session?.user.email;
  const [borrows, setBorrows] = useState(null);

  useEffect(() => {
    if (!email) return;
    api("/borrows", "GET")
      .then(setBorrows)
      .catch((error) => {
        toast.error(error.message);
        setBorrows([]);
      });
  }, [email]);

  const handleReturn = async (id) => {
    try {
      await api(`/borrows/${id}`, "DELETE");
      setBorrows(borrows.filter((b) => b._id !== id));
      toast.success("Book returned");
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (!borrows) return <span className="loading loading-spinner loading-lg mx-auto block" />;

  return (
    <section>
      <h1 className="mb-6 font-heading text-3xl font-semibold">My Borrows</h1>
      {borrows.length === 0 ? (
        <p className="text-muted">You have not borrowed any books yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full min-w-150 text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                {["Cover", "Title", "Borrow Date", "Return Date", "Action"].map((h) => <th key={h} className="p-3">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {borrows.map((b) => (
                <tr key={b._id} className="border-b border-line">
                  <td className="p-3"><Image width={150} height={350} src={b.bookImage} alt={b.bookTitle} className="h-16 w-12 object-cover" /></td>
                  <td className="p-3 font-heading font-semibold">{b.bookTitle}</td>
                  <td className="p-3">{date(b.borrowDate)}</td>
                  <td className="p-3 font-semibold text-stamp">{date(b.returnDate)}</td>
                  <td className="p-3">
                    <button onClick={() => handleReturn(b._id)} className="bg-marigold px-4 py-2 font-semibold text-navy">Return Book</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}