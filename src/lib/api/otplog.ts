export type SendOtpPayload = { phone: string };
export type VerifyOtpPayload = { phone: string; otp: string };

export async function sendOtp(payload: SendOtpPayload) {
  const res = await fetch("/api/member/send-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to send OTP");

  return data;
}

export async function verifyOtp(payload: VerifyOtpPayload) {
  const res = await fetch("/api/member/verify-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "OTP verification failed");

  return data;
}
