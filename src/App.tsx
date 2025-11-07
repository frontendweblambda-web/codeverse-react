import { useEffect } from "react";
import { RouterProvider } from "react-router";
import { useAuth } from "./components/context/auth";
import { routes } from "./routes";

/**
 * Root component
 * @returns
 */
function App() {
  const { checkAuth } = useAuth();
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      checkAuth?.();
    }
  }, []);

  return <RouterProvider router={routes} />;
}

export default App;
