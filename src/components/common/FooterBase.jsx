import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";

export default function FooterBase() {
    return (
        <Navbar
            bg="primary"
            data-bs-theme="dark"
            fixed="bottom"
            className="mt-4"
        >
            <Container>
                <Navbar.Brand href="/home">
                    Dhurakij Pundit University
                </Navbar.Brand>
            </Container>
        </Navbar>
    );
}
