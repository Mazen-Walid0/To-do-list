import { TickCircle, Edit, Trash } from "iconsax-reactjs";
import { useState } from "react";
import EditTask from "./EditTask";
import DeleteTask from "./DeleteTask";

export default function Task({ dataTasks, setDataTasks, active }) {
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [taskToDelet, setTaskToDelete] = useState(null);
  // localStorage.clear();

  return (
    <>
      {dataTasks.map((task) => {
        if (active === "done" && !task.isDone) return null;
        if (active === "notDone" && task.isDone) return null;

        return (
          <div key={task.id} className="task">
            <div className="text" style={{ textAlign: "start" }}>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
            </div>
            <div className="buttons-task">
              <button
                className={`${task.isDone ? "done" : "check"}`}
                onClick={() =>
                  setDataTasks(
                    dataTasks.map((t) =>
                      t.id === task.id ? { ...t, isDone: !t.isDone } : t
                    )
                  )
                }
              >
                <TickCircle size="32" />
              </button>
              <button className="edit">
                <Edit
                  size="32"
                  color="hsl(210deg 100% 45.1%)"
                  onClick={() => setTaskToEdit(task)}
                />
              </button>
              <button className="delete">
                <Trash
                  size="32"
                  color="red"
                  onClick={() => setTaskToDelete(task)}
                />
              </button>
            </div>
          </div>
        );
      })}
      <EditTask
        task={taskToEdit}
        setTask={setTaskToEdit}
        setDataTasks={setDataTasks}
      />
      <DeleteTask
        task={taskToDelet}
        setTask={setTaskToDelete}
        setDataTasks={setDataTasks}
      />
    </>
  );
}
