export async function registerMember(payload: any) {
  const res = await fetch("/api/member/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Registration failed");
  }

  return res.json();
}
