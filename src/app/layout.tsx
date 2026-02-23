import ThemeProviderWrapper from "@/providers/ThemeProviderWrapper";
import { AuthProvider } from "@/app/context/AuthContext";
import Script from "next/script";
export const metadata = {
  title: "Admin Portal",
  description: "Gym Admin Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
       <head>
        {/* ✅ Razorpay Script */}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="beforeInteractive"
        />
      </head>
      <body>
        <ThemeProviderWrapper>
          
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProviderWrapper>

      </body>
    </html>
  );
}
