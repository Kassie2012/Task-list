import { useLocation, Link } from "react-router-dom";
import { Container, Alert, Button, Stack } from "react-bootstrap";
import { useAuth0 } from "@auth0/auth0-react";
import type { ReactElement } from "react";

export default function ErrorPage(): ReactElement {
    const { loginWithRedirect } = useAuth0();
    const params = new URLSearchParams(useLocation().search);
    const loc = useLocation();

    const msg =
    params.get("msg") ||
    params.get("error_description") ||
    params.get("error") ||
    "Something isn't right here 👀";

    return (
            <Container className="mt-5">
                <Alert variant="danger" role="alert" aria-live="assertive">
                    {msg}
                </Alert>

                <Stack direction="horizontal" gap={2}>
                    <Link to="/" className="btn btn-outline-secondary btn-sm">
                    Home
                    </Link>

                    <Button
                        size="sm"
                        onClick={() => loginWithRedirect({
                            appState: { returnTo: loc.pathname + loc.search },
                        })}
                            >
                            Try again?
                    </Button>
                </Stack>
        </Container>
    );
}