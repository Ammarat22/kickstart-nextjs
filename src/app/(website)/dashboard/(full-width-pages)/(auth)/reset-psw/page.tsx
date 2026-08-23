import ResetPasswordForm from "@/components/auth/ResetPassword";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js Reset Password Page | TailAdmin - Next.js Dashboard Template",
  description: "This is Next.js Reset Password Page TailAdmin Dashboard Template",
};

export default function ResetPassword() {
  return <ResetPasswordForm />;
}
