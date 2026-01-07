import { useEffect, useState } from "react";
import "./App.css";
import TodoApp from "./TodoApp";

export default function App() {
  const [dataTasks, setDataTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks
      ? JSON.parse(savedTasks)
      : [
          {
            id: 1,
            title: "قراءة كتاب",
            description: "فى 30 يوم",
            isDone: false,
          },
          {
            id: 2,
            title: "مذاكرة React",
            description: "درس يوميًا",
            isDone: false,
          },
          {
            id: 3,
            title: "تمرين رياضة",
            description: "20 دقيقة",
            isDone: true,
          },
          {
            id: 4,
            title: "مراجعة كود",
            description: "مشروع Todo",
            isDone: false,
          },
          {
            id: 5,
            title: "قراءة قرآن",
            description: "جزء يوميًا",
            isDone: true,
          },
          {
            id: 6,
            title: "دراسة 2 فيديو لتطوير الإنجليزى",
            description: "يوميًا",
            isDone: true,
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(dataTasks));
  }, [dataTasks]);

  return (
    <div className="App" style={{ marginTop: "25px", textAlign: "center" }}>
      <TodoApp dataTasks={dataTasks} setDataTasks={setDataTasks} />
    </div>
  );
}
