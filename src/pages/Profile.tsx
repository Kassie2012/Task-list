import { useAuth0 } from "@auth0/auth0-react";
import type { AuthUser } from "../components/types";

const ProfilePage: React.FC = () => {
  const { user } = useAuth0<AuthUser>();

  if (!user) return null;
  return (
      <div>
        <img src={user.picture} alt={user.name} />
        <h2>{user.name}</h2>
        <p>{user.email}</p>
      </div>
    );
};

export default ProfilePage;