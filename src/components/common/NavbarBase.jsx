import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";

export default function NavbarBase() {
    return (
        <Navbar bg="primary" data-bs-theme="dark">
            <Container>
                <Navbar.Brand as={Link} to="/home">
                    ระบบบริหารจัดการ
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav" />

                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/">
                            หน้าหลัก
                        </Nav.Link>

                        <Nav.Link as={Link} to="/customers">
                            ข้อมูลลูกค้า
                        </Nav.Link>

                        <NavDropdown title="ข้อมูลสินค้า" id="basic-nav-dropdown">
                            <NavDropdown.Item as={Link} to="/products">
                                สินค้าทั้งหมด
                            </NavDropdown.Item>
                        </NavDropdown>

                        <Nav.Link as={Link} to="/about">
                            เกี่ยวกับ
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
