import { useAuth } from "react-oidc-context";
import { Button } from "@mui/material";

export default function LogoutButton() {
  const auth = useAuth();

  const signOutRedirect = () => {
    const clientId = "3hcccpoqsfgqf3lbe9d1u7i558"; // your Cognito app client id
    const logoutUri = window.location.origin + "/";     // must match callback URL in Cognito
    const cognitoDomain = "https://eu-west-2p43yo7rhl.auth.eu-west-2.amazoncognito.com";
    window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`;
  };

  return (
    <Button
      onClick={() => {
        // clear local OIDC tokens
        auth.removeUser();
        // redirect to Cognito logout
        signOutRedirect();
      }}
      variant="outlined"
      size="small"
    >
      Logout
    </Button>
  );
}
