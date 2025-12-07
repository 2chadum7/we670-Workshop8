import { Table, Container } from "react-bootstrap";

const customers = [
    {
        id: 1,
        name: "ชาคร แป้นสุข",
        phone: "063-146-2405",
        email: "chakara2405@gmail.com",
        address: "156/1 ม.5 ต.ที่วัง อ.ทุ่งสง จ.นครศรีธรรมราช 80110",
    },
    {
        id: 2,
        name: "ณัฐธิดา ศิริสม",
        phone: "061-830-9982",
        email: "Kkxreem@gmail.com",
        address: "51/17 แขวงคลองสองต้นนุ่น เขตลาดกระบัง กรุงเทพฯ 10520",
    },
];

export default function Customers() {
    return (
        <Container className="p-4">
            <h3 className="mb-3">ข้อมูลลูกค้า</h3>
            <Table striped bordered hover size="sm">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>ชื่อ - นามสกุล</th>
                        <th>เบอร์โทร</th>
                        <th>อีเมล</th>
                        <th>ที่อยู่</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map((c, index) => (
                        <tr key={c.id}>
                            <td>{index + 1}</td>
                            <td>{c.name}</td>
                            <td>{c.phone}</td>
                            <td>{c.email}</td>
                            <td>{c.address}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
}
