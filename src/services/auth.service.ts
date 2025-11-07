import type { SignupFormData } from "@/core/schema/auth";
import { Api } from "@/lib/axios-instance";
import type { AuthResponse } from "@/types/auth";
import type { ApiResponse } from "@/types/common";

export class AuthService {
  initSignup() {
    return {
      name: "",
      email: "",
      password: "",
      mobile: "",
      confirmPassword: "",
    };
  }
  initLogin() {
    return {
      email: "",
      password: "",
    };
  }

  async login(values: ReturnType<typeof authService.initLogin>) {
    return await Api.post<ApiResponse<AuthResponse>>("/login", values);
  }

  async signup(values: SignupFormData) {
    return await Api.post<ApiResponse<AuthResponse>>("/signup", values);
  }
}

export const authService = new AuthService();
