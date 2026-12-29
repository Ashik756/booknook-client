import { authClient } from "./auth-client";

export async function api(path, method, body) {
  const headers = { "Content-Type": "application/json" };
  if (method !== "GET" || path.startsWith("/borrows") || path.startsWith("/books/")) {
    const { data } = await authClient.token();
    if (data?.token) headers.authorization = `Bearer ${data.token}`;
  }

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}


export async function uploadImage(file) {
  const form = new FormData();
  form.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`, {
    method: "POST",
    body: form,
  });
  const data = await res.json();
  if (!data.success) throw new Error("Image upload failed");
  return data.data.url;
}
