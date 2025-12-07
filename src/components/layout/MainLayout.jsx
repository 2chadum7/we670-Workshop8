import Container from "react-bootstrap/Container";
import NavbarBase from "../common/NavbarBase";
import FooterBase from "../common/FooterBase";

export default function MainLayout({ children }) {
    return (
        <div className="app min-vh-100 d-flex flex-column">
            <NavbarBase />
            <Container className="flex-grow-1">{children}</Container>
            <FooterBase />
        </div>
    );
}
