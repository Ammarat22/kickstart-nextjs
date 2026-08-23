import TwoFactorAuth from "@/components/auth/TwoFactorAuth";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js Two-Factor Authentication Page | TailAdmin - Next.js Dashboard Template",
  description: "This is Next.js Two-Factor Authentication Page TailAdmin Dashboard Template",
};

export default function TwoFactorAuthPage() {
  return <TwoFactorAuth />;
}
