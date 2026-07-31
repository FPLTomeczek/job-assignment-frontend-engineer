import { Profile } from "api/types";

interface ProfileFollowButtonProps {
  profile: Profile;
}

export default function ProfileFollowButton({ profile }: ProfileFollowButtonProps) {
  return (
    <button className="btn btn-sm btn-outline-secondary action-btn" type="button" disabled>
      <i className="ion-plus-round" />
      &nbsp; Follow {profile.username}
    </button>
  );
}
