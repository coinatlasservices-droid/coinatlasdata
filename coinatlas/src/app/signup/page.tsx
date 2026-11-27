import AuthForm from "@/components/auth/AuthForm";
import AuthLayout from "@/components/auth/AuthLayout";

export const metadata = {
  title: "Sign up · Coin Atlas",
  description:
    "Create a free Coin Atlas account to follow markets, build watchlists, and get instant price alerts.",
};

export default function SignupPage() {
  return (
    <AuthLayout
      eyebrow="Get started — it's free"
      title="Create your Coin Atlas account"
      subtitle="Free forever. Watchlists, alerts, and a personal portfolio dashboard."
    >
      <AuthForm mode="signup" />
    </AuthLayout>
  );
}
