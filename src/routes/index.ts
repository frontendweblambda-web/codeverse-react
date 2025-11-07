import Layout from "@/components/layout";
import auth from "@/middleware/auth";
import { time } from "@/middleware/time.middleware";
import DashboardPage from "@/modules/admin/dashboard";
import AdminLayout from "@/modules/admin/layout";
import AuthLayout from "@/modules/auth/auth-layout";
import LoginPage from "@/modules/auth/login";
import SignupPage from "@/modules/auth/signup";
import HomePage from "@/modules/home";
import { createBrowserRouter } from "react-router";

const routes = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    middleware: [time],
    children: [
      { index: true, Component: HomePage },
      {
        path: "/auth",
        Component: AuthLayout,
        children: [
          {
            index: true,
            Component: LoginPage,
            loader: () => {
              return "Hello world";
            },
          },
          { path: "signup", Component: SignupPage },
        ],
      },
      {
        path: "/admin",
        Component: AdminLayout,
        middleware: [auth],
        children: [{ index: true, Component: DashboardPage }],
      },
    ],
  },
]);

export { routes };
