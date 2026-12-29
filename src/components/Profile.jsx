"use client";

import { authClient } from "@/lib/auth-client";
import Avatar from "./Avatar";

export default function Profile() {
  const { data: session, isPending } = authClient.useSession();
  if (isPending) return <span className="loading loading-spinner loading-lg mx-auto block" />;

  const user = session?.user;
  if (!user) return <p className="text-center">Please log in.</p>;

  return (
    <div className="mx-auto max-w-sm rounded-xl border border-line bg-surface p-8 text-center">
      <div className="mx-auto mb-4 h-24 w-24 overflow-hidden rounded-full text-3xl">
        <Avatar user={user} />
      </div>
      <h1 className="font-heading text-2xl font-semibold">{user.name}</h1>
      <p className="text-muted">{user.email}</p>
    </div>
  );
}