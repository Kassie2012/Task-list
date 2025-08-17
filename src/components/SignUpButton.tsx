import { useAuth0 } from '@auth0/auth0-react'

export default function SignUpButton() {
    const { loginWithRedirect } = useAuth0();
    return (
        <button
        className="btn btn-primary btn-sm"
        onClick={() =>
            loginWithRedirect({
                authorizationParams: { 
                    screen_hint: "signup",}
            })
        }
        >
            Sign up
        </button>
    );
}