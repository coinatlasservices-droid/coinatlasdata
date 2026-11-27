import AuthForm from "@/components/auth/AuthForm";
import AuthLayout from "@/components/auth/AuthLayout";

export const metadata = {
  title: "Log in · Coin Atlas",
  description:
    "Log in to Coin Atlas to track your portfolio, save your watchlist, and set custom price alerts.",
};

export default function LoginPage() {
  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Log in to Coin Atlas"
      subtitle="Pick up right where you left off — your watchlist, portfolio, and alerts are waiting."
    >
      <AuthForm mode="login" />
    </AuthLayout>
  );
}
