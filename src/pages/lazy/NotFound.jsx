import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <Container className="min-vh-100 d-flex align-items-center">
            <div className="justify-content-center">
                <h1>ไม่พบหน้านี้</h1>
                <Button as={Link} to="/" variant="primary" className="mt-3">
                    ไปหน้าหลัก
                </Button>
            </div>
        </Container>
    );
}
