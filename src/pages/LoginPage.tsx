import { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import type { ReactElement } from "react";
import { Container, Stack, Spinner} from "react-bootstrap";

export default function LoginPage(): ReactElement {
    const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

    useEffect(() => {
        if (!isAuthenticated && !isLoading) {
            void loginWithRedirect();
        }
    }, [isAuthenticated, isLoading, loginWithRedirect]);

    return (
        <Container className="min-vh-100 d-flex align-items-center justify-content-center">
            <Stack direction="horizontal" gap={2} role="status" aria-live="polite">
                <Spinner animation="border" size="sm" />
                <span>{isAuthenticated ? "Logged In." : "Redirecting to login..."}</span>
            </Stack>
        </Container>
    );
}