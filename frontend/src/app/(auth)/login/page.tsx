import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/common/placeholder-page";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <PlaceholderPage
      title="Login"
      description="Secure sign-in for citizens, representatives, departments and administrators."
    />
  );
}
