// src/TestAuthPage.jsx
import { useAuth } from "react-oidc-context";

export default function TestAuthPage() {
  const auth = useAuth();

  const signOutRedirect = () => {
    const clientId = "3hcccpoqsfgqf3lbe9d1u7i558"; // client id
    const logoutUri = window.location.origin + "/";
    const cognitoDomain = "https://your-app-auth.auth.eu-west-2.amazoncognito.com"; // hosted UI domain
    window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`;
  };

  if (auth.isLoading) return <div>Loading...</div>;
  if (auth.error) return <div>Error: {auth.error.message}</div>;

  if (auth.isAuthenticated) {
    return (
      <div>
        <pre>Hello: {auth.user?.profile.email}</pre>
        <pre>Groups: {JSON.stringify(auth.user?.profile["cognito:groups"])}</pre>
        <button onClick={() => auth.removeUser()}>Sign out (local)</button>
        <button onClick={signOutRedirect}>Sign out (Cognito)</button>
      </div>
    );
  }

  return <button onClick={() => auth.signinRedirect()}>Sign in</button>;
}
