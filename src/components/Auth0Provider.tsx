import React from "react";
import { Auth0Provider } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";

type Props = {
  children: React.ReactNode };


const Auth0ProviderWithNavigate: React.FC<Props> = ({
  children,
}) => {
  const navigate = useNavigate();
  const domain = import.meta.env.VITE_AUTH0_DOMAIN || "dev-trag6hsl4wwa4yng.us.auth0.com";
  const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID || "OYaMyeCI9xQpayx1HAfE9ZE848xTTStv";
  const redirectUri = "http://localhost:5173/callback"; 

  const onRedirectCallback = (appState: unknown) => {
    const state= appState as { returnTo: string } | undefined;
    navigate(state?.returnTo || "/");
  };
  
  if (!(domain && clientId && redirectUri)) {
    return null;
  }

  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: redirectUri,
        scope: "openid profile email",
      }}
      onRedirectCallback={onRedirectCallback}
      cacheLocation="localstorage"
    >
      {children}
    </Auth0Provider>
  );
};

export default Auth0ProviderWithNavigate;