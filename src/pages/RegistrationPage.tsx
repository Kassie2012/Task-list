import { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Container, Stack, Spinner, Alert, Button } from "react-bootstrap";


export default function LoginPage() {
    const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

    useEffect(() => {
        if (!isAuthenticated && !isLoading) {
            void loginWithRedirect({
                authorizationParams: {
                    screen_hint: "signup",
                },
            });
        }
    }, [isAuthenticated, isLoading, loginWithRedirect]);

    if (isAuthenticated) {
    return (
        <Container className="mt-5">
            <Alert variant="success">You're already signed in.</Alert>
            <Button href="/" size="sm">Task List</Button>
        </Container>
    );
}

return (
        <Container className="min-vh-100 d-flex align-items-center justify-content-center">
            <Stack direction="horizontal" gap={2} role="status" aria-live="polite">
                <Spinner animation="border" size="sm" />
                <span>Opening Registration...</span>
            </Stack>
        </Container>
    );
}