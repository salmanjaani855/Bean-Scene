import { Toaster } from "react-hot-toast";
import { getUser } from "@/lib/auth";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata = {
  title: "Bean Scene – Coffee Shop",
  description: "Bean Scene is a coffee shop that provides you with quality coffee that helps boost your productivity.",
};

export default async function RootLayout({ children }) {
  const user = await getUser(); // read the login cookie once, on the server

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Clicker+Script&family=Playfair+Display:wght@400;600;700;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <AuthProvider initialUser={user}>
          <CartProvider>
            {children}
            <Footer />
          </CartProvider>
        </AuthProvider>
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: { background: "#603809", color: "#fff", borderRadius: "999px", fontFamily: "var(--serif)" },
          }}
        />
      </body>
    </html>
  );
}
