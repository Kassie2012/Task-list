import { useAuth0 } from "@auth0/auth0-react";
import LoginButton from "./LoginButton";
import LogoutButton from "./LogoutButton";
import SignUpButton from "./SignUpButton";
import type { ReactElement } from "react";

type NavBarButtonProps = {
    className?: string;
    showSignUp?: boolean;
};

export default function NavBarButtons({
    className, 
    showSignUp = true,
}: NavBarButtonProps ): ReactElement {
    const { isAuthenticated, isLoading } = useAuth0();

    if (isLoading) {
        return <div className={className} aria-live="polite" />;
    }

    return (
        <div className={`d-flex align-items-center gap-2 ${className}`}>
            {isAuthenticated ? (
                <LogoutButton />
            ) : (
                <>
                <LoginButton />
                {showSignUp && <SignUpButton />}
                </>
            )}
        </div>
    );
}