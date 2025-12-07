import { useEffect, useState } from "react";
import axios from "axios";
import {
    Container,
    Table,
    Button,
    Modal,
    Form,
    ButtonGroup,
} from "react-bootstrap";

const TABLE_ID = 764931;
const BASEROW_TOKEN = "Token GYLRTMZegxLLeQ85qKkxFAJxhAZ1OFgA";

const LIST_URL = `https://api.baserow.io/api/database/rows/table/${TABLE_ID}/?user_field_names=true`;
const ROW_URL = (rowId) =>
    `https://api.baserow.io/api/database/rows/table/${TABLE_ID}/${rowId}/?user_field_names=true`;
const DELETE_URL = (rowId) =>
    `https://api.baserow.io/api/database/rows/table/${TABLE_ID}/${rowId}/`;

export default function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [show, setShow] = useState(false);
    const [product, setProduct] = useState({
        id: 0,
        product_name: "",
        product_price: "",
        product_description: "",
        product_amount: "",
        product_image: "",
        product_type: "",
    });

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const resetForm = () =>
        setProduct({
            id: 0,
            product_name: "",
            product_price: "",
            product_description: "",
            product_amount: "",
            product_image: "",
            product_type: "",
        });

    const listProducts = () => {
        setLoading(true);
        setError(null);

        axios
            .get(LIST_URL, {
                headers: {
                    Authorization: BASEROW_TOKEN,
                },
            })
            .then((res) => {
                setProducts(res.data.results || []);
            })
            .catch((err) => {
                console.error(err);
                setError("เกิดข้อผิดพลาดในการโหลดข้อมูลสินค้า");
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        listProducts();
    }, []);

    const handleInputChange = (field, value) => {
        setProduct((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleAddNew = () => {
        resetForm();
        handleShow();
    };

    const handleEdit = (item) => {
        setProduct({
            id: item.id,
            product_name: item.product_name || "",
            product_price: item.product_price || "",
            product_description: item.product_description || "",
            product_amount: item.product_amount || "",
            product_image: item.product_image || "",
            product_type: item.product_type || "",
        });
        setShow(true);
    };

    const createProduct = () => {
        if (!product.product_name) {
            alert("กรุณากรอกชื่อสินค้า");
            return;
        }

        const data = {
            product_name: product.product_name,
            product_price: product.product_price,
            product_description: product.product_description,
            product_amount: product.product_amount,
            product_image: product.product_image,
            product_type: product.product_type,
        };

        axios
            .post(LIST_URL, data, {
                headers: {
                    Authorization: BASEROW_TOKEN,
                },
            })
            .then(() => {
                handleClose();
                resetForm();
                listProducts();
            })
            .catch((err) => {
                console.error(err);
                setError("เกิดข้อผิดพลาดในการบันทึกสินค้า");
            });
    };

    const updateProduct = (rowId) => {
        if (!product.product_name) {
            alert("กรุณากรอกชื่อสินค้า");
            return;
        }

        const data = {
            product_name: product.product_name,
            product_price: product.product_price,
            product_description: product.product_description,
            product_amount: product.product_amount,
            product_image: product.product_image,
            product_type: product.product_type,
        };

        axios
            .patch(ROW_URL(rowId), data, {
                headers: {
                    Authorization: BASEROW_TOKEN,
                },
            })
            .then(() => {
                handleClose();
                resetForm();
                listProducts();
            })
            .catch((err) => {
                console.error(err);
                setError("เกิดข้อผิดพลาดในการแก้ไขสินค้า");
            });
    };

    const deleteProduct = (rowId, name) => {
        const ok = window.confirm(`ต้องการลบสินค้า "${name}" ใช่หรือไม่?`);
        if (!ok) return;

        axios
            .delete(DELETE_URL(rowId), {
                headers: {
                    Authorization: BASEROW_TOKEN,
                },
            })
            .then(() => {
                listProducts();
            })
            .catch((err) => {
                console.error(err);
                setError("เกิดข้อผิดพลาดในการลบสินค้า");
            });
    };

    const handleSave = () => {
        if (product.id > 0) updateProduct(product.id);
        else createProduct();
    };

    return (
        <Container className="p-4">
            <h3 className="mb-3">ข้อมูลสินค้า</h3>

            <Button className="mb-3" onClick={handleAddNew}>
                เพิ่มสินค้า
            </Button>

            {loading && <p>กำลังโหลดข้อมูล...</p>}
            {error && <p className="text-danger">{error}</p>}

            <Table striped bordered hover size="sm">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>รูปภาพ</th>
                        <th>ชื่อสินค้า</th>
                        <th>ประเภท</th>
                        <th>ราคา</th>
                        <th>จำนวน</th>
                        <th>คำอธิบาย</th>
                        <th>จัดการ</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p, index) => (
                        <tr key={p.id}>
                            <td>{index + 1}</td>
                            <td>
                                {p.product_image && (
                                    <img
                                        src={p.product_image}
                                        alt={p.product_name}
                                        style={{
                                            width: 60,
                                            height: 60,
                                            objectFit: "cover",
                                            borderRadius: 8,
                                        }}
                                    />
                                )}
                            </td>
                            <td>{p.product_name}</td>
                            <td>{p.product_type}</td>
                            <td>{p.product_price}</td>
                            <td>{p.product_amount}</td>
                            <td>{p.product_description}</td>
                            <td>
                                <ButtonGroup>
                                    <Button
                                        size="sm"
                                        variant="warning"
                                        onClick={() => handleEdit(p)}
                                    >
                                        แก้ไข
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="danger"
                                        onClick={() => deleteProduct(p.id, p.product_name)}
                                    >
                                        ลบ
                                    </Button>
                                </ButtonGroup>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <Modal show={show} onHide={handleClose} size="lg" centered>
                <Modal.Header closeButton>
                    <Modal.Title>ฟอร์มบันทึกสินค้า</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-2">
                            <Form.Label>ชื่อสินค้า</Form.Label>
                            <Form.Control
                                value={product.product_name}
                                onChange={(e) =>
                                    handleInputChange("product_name", e.target.value)
                                }
                            />
                        </Form.Group>

                        <Form.Group className="mb-2">
                            <Form.Label>ประเภท</Form.Label>
                            <Form.Control
                                value={product.product_type}
                                onChange={(e) =>
                                    handleInputChange("product_type", e.target.value)
                                }
                            />
                        </Form.Group>

                        <Form.Group className="mb-2">
                            <Form.Label>ราคา</Form.Label>
                            <Form.Control
                                type="number"
                                value={product.product_price}
                                onChange={(e) =>
                                    handleInputChange("product_price", e.target.value)
                                }
                            />
                        </Form.Group>

                        <Form.Group className="mb-2">
                            <Form.Label>จำนวน</Form.Label>
                            <Form.Control
                                type="number"
                                value={product.product_amount}
                                onChange={(e) =>
                                    handleInputChange("product_amount", e.target.value)
                                }
                            />
                        </Form.Group>

                        <Form.Group className="mb-2">
                            <Form.Label>ลิงก์รูปภาพ (URL)</Form.Label>
                            <Form.Control
                                value={product.product_image}
                                onChange={(e) =>
                                    handleInputChange("product_image", e.target.value)
                                }
                            />
                        </Form.Group>

                        <Form.Group className="mb-2">
                            <Form.Label>คำอธิบาย</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                value={product.product_description}
                                onChange={(e) =>
                                    handleInputChange("product_description", e.target.value)
                                }
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        ปิด
                    </Button>
                    <Button variant="primary" onClick={handleSave}>
                        บันทึก
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
}
