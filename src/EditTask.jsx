import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";

export default function EditTask({ task, setTask, setDataTasks }) {
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    task && setFormData(task);
  }, [task]);

  if (!task || !formData) return null;

  const handleSave = () => {
    setDataTasks((prev) => prev.map((t) => (t.id === task.id ? formData : t)));
    setTask(null);
  };

  return (
    <Modal show={true}>
      <Modal.Title style={{ textAlign: "center", marginTop: "15px" }}>
        تعديل المهمة
      </Modal.Title>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>عنوان المهمة</Form.Label>
            <Form.Control
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>تفاصيل المهمة</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={() => setTask(null)}>
          إلغاء
        </Button>
        <Button
          variant="primary"
          onClick={handleSave}
          disabled={!formData.title.trim()}
        >
          حفظ
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
