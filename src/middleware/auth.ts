import { redirect, type MiddlewareFunction } from "react-router";

// middleware functions now receive { request, context } and next()
const auth: MiddlewareFunction = async (_, next) => {
  // localStorage is only available on the client side

  const token =
    typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;

  if (!token) {
    // stop chain and redirect
    throw redirect("/auth");
  }

  // You can store token in context for later use
  // ✅ Use the context API instead of direct assignment
  //   context.set("token", token);

  // continue the chain
  return next();
};

export default auth;
