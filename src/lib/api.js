// server-এ data পাঠানোর একটাই জায়গা (JWT পরে এখানে যোগ হবে)
export async function api(path, method, body) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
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
