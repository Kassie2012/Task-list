import type { ReactNode } from "react";
import { Container } from "react-bootstrap";
import NavBar from "./NavBar";
import NavBarButtons from "./NavBarButtons";


type PageLayoutProps = {
    children?: ReactNode;
};

const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
    return (
        <>
        <NavBar/>
        <Container className="my-3" as="main">
            <h1 className="mb-3">Task List</h1>
            {children}
            <footer className="text-center py-3">
                <NavBarButtons />
            </footer>
        </Container>
        </>
    );
};

export default PageLayout