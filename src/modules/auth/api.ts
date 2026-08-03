import { request } from "api/client";
import { LoginUserRequest, UserResponse } from "api/types";

export async function login(email: string, password: string) {
  const body: LoginUserRequest = { user: { email, password } };
  const response = await request<UserResponse>("/users/login", { method: "POST", body });
  return response.user;
}

export async function getCurrentUser(token: string) {
  const response = await request<UserResponse>("/user", { token });
  return response.user;
}
