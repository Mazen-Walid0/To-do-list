import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";

export default function AddTask({ dataTasks, setDataTasks }) {
  const [show, setShow] = useState(false);
  const [AddData, setAddData] = useState({
    id: dataTasks.length + 1000,
    title: "",
    description: "",
    isDone: false,
  });
  // console.log(AddData);

  const handleClose = () => {
    setDataTasks((prevTasks) => [...prevTasks, AddData]);

    setShow(false);
  };
  const handleShow = () => setShow(true);

  return (
    <>
      <Button
        variant="primary"
        onClick={handleShow}
        style={{ marginTop: "30px" }}
      >
        إضافة مهمة جديدة
      </Button>

      <Modal show={show}>
        <Modal.Title style={{ textAlign: "center", marginTop: "15px" }}>
          إضافة مهمة جديدة
        </Modal.Title>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>عنوان المهمة</Form.Label>
              <Form.Control
                type="text"
                autoFocus
                value={AddData.title}
                onChange={(e) =>
                  setAddData({ ...AddData, title: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>تفاصيل المهمة</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                value={AddData.description}
                onChange={(e) =>
                  setAddData({ ...AddData, description: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            إلغاء
          </Button>
          <Button
            variant="primary"
            onClick={handleClose}
            disabled={!AddData.title.trim()}
          >
            إضافة
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
