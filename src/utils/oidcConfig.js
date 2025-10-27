export const oidcConfig = {
  authority: "https://cognito-idp.eu-west-2.amazonaws.com/eu-west-2_P43yo7rHl",
  client_id: "3hcccpoqsfgqf3lbe9d1u7i558",
  redirect_uri: window.location.origin + "/", // works for localhost + CloudFront
  response_type: "code",
  response_mode: "query",
  scope: "openid email",
};