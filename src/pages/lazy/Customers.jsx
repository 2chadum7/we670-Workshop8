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

const TABLE_ID = 764951;
const BASEROW_TOKEN = "Token GYLRTMZegxLLeQ85qKkxFAJxhAZ1OFgA";

const LIST_URL = `https://api.baserow.io/api/database/rows/table/${TABLE_ID}/?user_field_names=true`;
const ROW_URL = (rowId) =>
    `https://api.baserow.io/api/database/rows/table/${TABLE_ID}/${rowId}/?user_field_names=true`;
const DELETE_URL = (rowId) =>
    `https://api.baserow.io/api/database/rows/table/${TABLE_ID}/${rowId}/`;


export default function Customers() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [show, setShow] = useState(false);

    const [customer, setCustomer] = useState({
        id: 0,
        first_name: "",
        last_name: "",
        phone: "",
        email: "",
        avartar: "",
        birthday: "",
        address: "",
    });

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const resetCustomerForm = () => {
        setCustomer({
            id: 0,
            first_name: "",
            last_name: "",
            phone: "",
            email: "",
            avartar: "",
            birthday: "",
            address: "",
        });
    };
    const listCustomers = () => {
        setLoading(true);
        setError(null);

        axios
            .get(LIST_URL, {
                headers: {
                    Authorization: BASEROW_TOKEN,
                },
            })
            .then((res) => {
                setCustomers(res.data.results || []);
            })
            .catch((err) => {
                console.error(err);
                setError("เกิดข้อผิดพลาดในการโหลดข้อมูลลูกค้า");
            })
            .finally(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        listCustomers();
    }, []);

    const handleInputChange = (field, value) => {
        setCustomer((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleAddNew = () => {
        resetCustomerForm();
        handleShow();
    };

    const handleEdit = (selectedCustomer) => {
        setCustomer({
            id: selectedCustomer.id,
            first_name: selectedCustomer.first_name || "",
            last_name: selectedCustomer.last_name || "",
            phone: selectedCustomer.phone || "",
            email: selectedCustomer.email || "",
            avartar: selectedCustomer.avartar || "",
            birthday: selectedCustomer.birthday || "",
            address: selectedCustomer.address || "",
        });
        setShow(true);
    };

    const createCustomers = () => {
        if (customer.first_name.length <= 0 || customer.last_name.length <= 0) {
            alert("กรุณากรอกชื่อและนามสกุล");
            return false;
        }

        const data = {
            first_name: customer.first_name,
            last_name: customer.last_name,
            phone: customer.phone,
            email: customer.email,
            avartar: customer.avartar,
            birthday: customer.birthday,
            address: customer.address,
        };

        const config = {
            method: "post",
            maxBodyLength: Infinity,
            url: LIST_URL,
            headers: {
                Authorization: BASEROW_TOKEN,
            },
            data: data,
        };

        axios
            .request(config)
            .then(() => {
                handleClose();
                resetCustomerForm();
                listCustomers();
            })
            .catch((err) => {
                console.error(err);
                setError("เกิดข้อผิดพลาดในการบันทึกข้อมูลลูกค้า");
            });
    };

    const updateCustomers = (rowId) => {
        if (customer.first_name.length <= 0 || customer.last_name.length <= 0) {
            alert("กรุณากรอกชื่อและนามสกุล");
            return false;
        }

        const data = {
            first_name: customer.first_name,
            last_name: customer.last_name,
            phone: customer.phone,
            email: customer.email,
            avartar: customer.avartar,
            birthday: customer.birthday,
            address: customer.address,
        };

        const config = {
            method: "patch",
            maxBodyLength: Infinity,
            url: ROW_URL(rowId),
            headers: {
                Authorization: BASEROW_TOKEN,
            },
            data: data,
        };

        axios
            .request(config)
            .then(() => {
                handleClose();
                resetCustomerForm();
                listCustomers();
            })
            .catch((err) => {
                console.error(err);
                setError("เกิดข้อผิดพลาดในการแก้ไขข้อมูลลูกค้า");
            });
    };

    const deleteCustomers = (rowId, firstName) => {
        const confirmDelete = window.confirm(
            `คุณต้องการลบข้อมูลของ ${firstName} ใช่หรือไม่?`
        );
        if (!confirmDelete) {
            return false;
        }

        const config = {
            method: "delete",
            maxBodyLength: Infinity,
            url: DELETE_URL(rowId),
            headers: {
                Authorization: BASEROW_TOKEN,
            },
        };

        axios
            .request(config)
            .then(() => {
                listCustomers();
            })
            .catch((err) => {
                console.error(err);
                setError("เกิดข้อผิดพลาดในการลบข้อมูลลูกค้า");
            });
    };

    const handleSave = () => {
        if (customer.id > 0) {
            updateCustomers(customer.id);
        } else {
            createCustomers();
        }
    };

    return (
        <Container className="p-4">
            <h3 className="mb-3">ข้อมูลลูกค้า</h3>

            <Button variant="primary" className="mb-3" onClick={handleAddNew}>
                เพิ่มข้อมูล
            </Button>

            {loading && <p>กำลังโหลดข้อมูล...</p>}
            {error && <p className="text-danger">{error}</p>}

            <Table striped bordered hover size="sm">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>รูปภาพ</th>
                        <th>ชื่อ - นามสกุล</th>
                        <th>เบอร์โทร</th>
                        <th>อีเมล</th>
                        <th>วันเกิด</th>
                        <th>ที่อยู่</th>
                        <th>จัดการ</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map((c, index) => (
                        <tr key={c.id}>
                            <td>{index + 1}</td>
                            <td>
                                {c.avartar && (
                                    <img
                                        src={c.avartar}
                                        alt={c.first_name}
                                        style={{ width: 40, height: 40, borderRadius: "50%" }}
                                    />
                                )}
                            </td>
                            <td>
                                {c.first_name} {c.last_name}
                            </td>
                            <td>{c.phone}</td>
                            <td>{c.email}</td>
                            <td>{c.birthday}</td>
                            <td>{c.address}</td>
                            <td>
                                <ButtonGroup className="mb-2">
                                    <Button
                                        variant="warning"
                                        size="sm"
                                        onClick={() => handleEdit(c)}
                                    >
                                        แก้ไข
                                    </Button>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        onClick={() => deleteCustomers(c.id, c.first_name)}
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
                    <Modal.Title>ฟอร์มบันทึกข้อมูลลูกค้า</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>ชื่อ</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="ชื่อ"
                                value={customer.first_name}
                                onChange={(e) =>
                                    handleInputChange("first_name", e.target.value)
                                }
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>นามสกุล</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="นามสกุล"
                                value={customer.last_name}
                                onChange={(e) =>
                                    handleInputChange("last_name", e.target.value)
                                }
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>เบอร์โทร</Form.Label>
                            <Form.Control
                                type="tel"
                                placeholder="เบอร์โทร"
                                value={customer.phone}
                                onChange={(e) => handleInputChange("phone", e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>อีเมล</Form.Label>
                            <Form.Control
                                type="email"
                                placeholder="อีเมล"
                                value={customer.email}
                                onChange={(e) => handleInputChange("email", e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>ลิงก์รูปภาพ (URL)</Form.Label>
                            <Form.Control
                                type="url"
                                placeholder="https://example.com/avatar.jpg"
                                value={customer.avartar}
                                onChange={(e) => handleInputChange("avartar", e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>วันเกิด</Form.Label>
                            <Form.Control
                                type="date"
                                value={customer.birthday}
                                onChange={(e) => handleInputChange("birthday", e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>ที่อยู่</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="ที่อยู่"
                                value={customer.address}
                                onChange={(e) => handleInputChange("address", e.target.value)}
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
