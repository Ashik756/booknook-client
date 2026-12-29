"use client";

import { authClient } from "@/lib/auth-client";

export default function Profile() {
  const { data: session, isPending } = authClient.useSession();
  if (isPending) return <span className="loading loading-spinner loading-lg mx-auto block" />;

  const user = session?.user;
  if (!user) return <p className="text-center">Please log in.</p>;

  return (
    <div className="mx-auto max-w-sm rounded-xl border border-line bg-surface p-8 text-center">
      {user.image && (
        <img src={user.image} alt={user.name} className="mx-auto mb-4 h-24 w-24 rounded-full object-cover" />
      )}
      <h1 className="font-heading text-2xl font-semibold">{user.name}</h1>
      <p className="text-muted">{user.email}</p>
    </div>
  );
}