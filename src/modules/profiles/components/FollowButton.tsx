import { useHistory } from "react-router-dom";

import { Profile } from "api/types";
import { useAuth } from "modules/auth/AuthContext";
import { paths } from "paths";

import { useToggleFollow } from "../hooks/useToggleFollow";

interface FollowButtonProps {
  profile: Profile;
  className?: string;
}

export default function FollowButton({ profile, className = "" }: FollowButtonProps) {
  const { isAuthenticated } = useAuth();
  const history = useHistory();
  const toggleFollow = useToggleFollow();

  function handleClick() {
    if (!isAuthenticated) {
      history.push(paths.login());
      return;
    }

    toggleFollow.mutate(profile);
  }

  const emphasis = profile.following ? "btn-secondary" : "btn-outline-secondary";

  const inFlight = toggleFollow.isPending;

  return (
    <button
      className={`btn btn-sm ${emphasis} ${className}`.trim()}
      type="button"
      onClick={handleClick}
      disabled={inFlight}
      aria-pressed={profile.following}
    >
      <i className="ion-plus-round" />
      &nbsp; {profile.following ? "Unfollow" : "Follow"} {profile.username}
    </button>
  );
}
