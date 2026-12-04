import { AuthShell } from "@/components/auth-shell";
import { SignupForm } from "./signup-form";

export const metadata = { title: "Sign up | PondoPath", referrer: "no-referrer" as const, alternates: { canonical: "/signup" } };

export default function SignupPage() {
  return <AuthShell stage="account"><SignupForm /></AuthShell>;
}
