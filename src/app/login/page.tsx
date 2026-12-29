import { RouteGuard } from "@/features/auth/components/RouteGuard";
import { LoginForm } from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <RouteGuard mode="guest">
      <LoginForm />
    </RouteGuard>
  );
}
