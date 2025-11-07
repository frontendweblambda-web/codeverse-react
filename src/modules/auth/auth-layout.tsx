import { useAuth } from "@/components/context/auth";
import { Navigate, Outlet } from "react-router";
import Footer from "./footer";
import AuthHeader from "./header";

/**
 * Auth layout
 * @returns
 */
export default function AuthLayout() {
  const {
    auth: { isAuth },
  } = useAuth();
  if (isAuth) return <Navigate to="/admin" />;

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <AuthHeader />
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">
            <Outlet />
          </div>
        </div>
        <Footer />
      </div>
      <div className="bg-muted relative hidden lg:block">
        <img
          src="https://ui.shadcn.com/placeholder.svg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
}
