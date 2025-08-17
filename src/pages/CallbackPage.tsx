import { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate, Link } from "react-router-dom";
import { Container, Stack, Spinner, Alert } from "react-bootstrap";
import type { ReactElement } from "react";

export default function CallbackPage(): ReactElement {
    const { isLoading, error } = useAuth0();
    const navigate = useNavigate();

    useEffect(() => {
        if (error) {
            navigate(`/error?msg=${encodeURIComponent(error.message)}`, { replace: true });
        }
    }, [error, navigate]);

    if (isLoading) {
        return (
            <Container className="min-vh-100 d-flex align-items-center justify-content-center">
                <Stack direction="horizontal" gap={2} role="status" aria-live="polite">
                    <Spinner animation="border" size="sm" />
                    <span>Finishing sign-in...</span>
                </Stack>
            </Container>
        );
    }

    // just in case someone hits callback with no params
    return (
        <Container className="min-vh-100 d-flex align-items-center justify-content-center">
            <Alert variant="info" className="mb-0">
                Nothing to see here. <Link to="/">Go Back</Link>
            </Alert>
            </Container>
    );
}