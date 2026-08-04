import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Profile } from "api/types";
import { articleKeys } from "modules/articles/queryKeys";
import { useAuth } from "modules/auth/AuthContext";

import { followUser, unfollowUser } from "../api";
import { profileKeys } from "../queryKeys";

export function useToggleFollow() {
  const queryClient = useQueryClient();
  const { token } = useAuth();

  return useMutation({
    mutationFn: (profile: Profile) => {
      if (token === null) {
        throw new Error("Cannot change a follow without a session");
      }

      return profile.following ? unfollowUser(profile.username, token) : followUser(profile.username, token);
    },
    onSuccess: updated => {
      queryClient.setQueryData(profileKeys.detail(updated.username), updated);
      queryClient.invalidateQueries({ queryKey: profileKeys.all });
      queryClient.invalidateQueries({ queryKey: articleKeys.all });
    },
  });
}
