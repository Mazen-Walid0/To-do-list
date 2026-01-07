import Button from "@mui/material/Button";
import Task from "./Task";
import AddTast from "./AddTask";
import { useState } from "react";

export default function TodoApp({ dataTasks, setDataTasks }) {
  const [active, setActive] = useState("all");
  return (
    <div className="todo-list">
      <h1>مهامى</h1>
      <hr />
      <div className="buttons">
        <Button
          variant={active === "all" ? "contained" : "outlined"}
          onClick={() => setActive("all")}
        >
          الكل
        </Button>
        <Button
          variant={active === "done" ? "contained" : "outlined"}
          onClick={() => setActive("done")}
        >
          منجز
        </Button>
        <Button
          variant={active === "notDone" ? "contained" : "outlined"}
          onClick={() => setActive("notDone")}
        >
          غير منجز
        </Button>
      </div>
      <Task dataTasks={dataTasks} setDataTasks={setDataTasks} active={active} />
      <AddTast dataTasks={dataTasks} setDataTasks={setDataTasks} />
    </div>
  );
}
