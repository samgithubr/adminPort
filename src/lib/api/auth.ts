export type LoginPayload = {
  email: string;
  password: string;
};

// export async function loginAdmin(payload: LoginPayload) {
//   const res = await fetch("/api/superadmin/login", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(payload),
//   });

//   const data = await res.json();

//   if (!res.ok) {
//     throw new Error(data.message || "Login failed");
//   }

//   return data;
// }

export async function loginAdmin(payload: LoginPayload) {
  const res = await fetch("http://localhost:5000/auth/admin-login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include", // ⭐ CRITICAL
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
}

