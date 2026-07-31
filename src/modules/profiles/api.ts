import { request } from "api/client";
import { ProfileResponse } from "api/types";

export async function getProfile(username: string, token?: string | null) {
  const response = await request<ProfileResponse>(`/profiles/${encodeURIComponent(username)}`, { token });
  return response.profile;
}
