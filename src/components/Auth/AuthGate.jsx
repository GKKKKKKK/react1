import { useEffect } from "react";
import { useAuth } from "react-oidc-context";

export default function AuthGate({ children }) {
  const auth = useAuth();

  console.log("🔎 Auth state:", {
    isLoading: auth.isLoading,
    isAuthenticated: auth.isAuthenticated,
    activeNavigator: auth.activeNavigator,
    error: auth.error,
    user: auth.user,
  });

  // ✅ Clean up query params once authenticated
  useEffect(() => {
    if (auth.isAuthenticated && window.location.search.includes("code=")) {
      const cleanUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
      console.log("✅ Cleaned up redirect URL");
    }
  }, [auth.isAuthenticated]);

  // 🚀 Handle login redirect
  useEffect(() => {
    if (auth.isLoading) return;        // still initializing
    if (auth.isAuthenticated) return;  // already logged in
    if (auth.activeNavigator) return;  // currently navigating
    if (auth.error) return;            // has error

    const timer = setTimeout(() => {
      console.log("🚀 Redirecting to Cognito login...");
      auth.signinRedirect();
    }, 200);

    return () => clearTimeout(timer);
  }, [auth.isLoading, auth.isAuthenticated, auth.activeNavigator, auth.error]);

  // 🧠 Optional graceful handling of the transient "state" error
  if (auth.error) {
    if (auth.error.message.includes("No matching state found")) {
      console.warn("⚠️ Ignoring transient OIDC state error on refresh");
      const cleanUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
      return <div>Reloading authentication...</div>;
    }
    return <div>Error: {auth.error.message}</div>;
  }

  if (auth.isLoading) return <div>Loading authentication...</div>;

  return children;
}
