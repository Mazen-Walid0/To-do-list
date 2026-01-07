// import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
// import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";

export default function DeleteTask({ task, setTask, setDataTasks }) {
  if (!task) return null;

  const handleDelete = () => {
    setDataTasks((prev) => prev.filter((t) => t.id !== task.id));
    setTask(null);
  };

  return (
    <Modal show={true}>
      <Modal.Title style={{ textAlign: "center", marginTop: "15px" }}>
        متأكد من حذف المهمة؟
      </Modal.Title>

      <Modal.Footer>
        <Button variant="secondary" onClick={() => setTask(null)}>
          إلغاء
        </Button>
        <Button variant="danger" onClick={handleDelete}>
          حذف
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
