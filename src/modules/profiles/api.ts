import { request } from "api/client";
import { ProfileResponse } from "api/types";

export async function getProfile(username: string, token?: string | null) {
  const response = await request<ProfileResponse>(`/profiles/${encodeURIComponent(username)}`, { token });
  return response.profile;
}

export async function followUser(username: string, token: string) {
  const response = await request<ProfileResponse>(`/profiles/${encodeURIComponent(username)}/follow`, {
    method: "POST",
    token,
  });
  return response.profile;
}

export async function unfollowUser(username: string, token: string) {
  const response = await request<ProfileResponse>(`/profiles/${encodeURIComponent(username)}/follow`, {
    method: "DELETE",
    token,
  });
  return response.profile;
}
