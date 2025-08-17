import { Nav, Navbar, Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import NavBarButtons from "./NavBarButtons";
import type { ReactElement } from "react";


export default function AppNavbar(): ReactElement {
    const { isAuthenticated } = useAuth0();

    return (
        <Navbar bg="light" variant="light" expand="sm" className="mb-3">
            <Container>
                <Navbar.Brand as={NavLink} to="/">Task List</Navbar.Brand>

                <Navbar.Toggle aria-controls="main-nav" />
                <Navbar.Collapse id="main-nav"> 
                <Nav className="me-auto">
                    <Nav.Link as={NavLink} to="/" end>
                    Home
                    </Nav.Link>
                    {isAuthenticated && (
                        <>
                        <Nav.Link as={NavLink} to="/profile">
                        Profile
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/tasks">
                        Dashboard
                        </Nav.Link>
                        </>
                    )}
                </Nav>
                <NavBarButtons className="ms-auto" />
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}