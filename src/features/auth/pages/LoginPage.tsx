// features/auth/pages/LoginPage.tsx
import { LoginForm } from "../components/LoginForm";

export const LoginPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Welcome Back
        </h2>
        <LoginForm />
      </div>
    </div>
  );
};