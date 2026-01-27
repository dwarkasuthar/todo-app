import { useEffect, useRef, useState } from "react";
import { MdDeleteForever, MdEdit } from "react-icons/md";
import { IoMdAdd, IoMdCheckmarkCircle } from "react-icons/io";
import { motion } from "framer-motion";
type Props = {};
function TodoApp({}: Props) {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);
  const [done, setDone] = useState<boolean[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [placeholder, setPlaceholder] = useState("");

  useEffect(() => {
    document.title = "Dwarka Todo App";
  });

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    const storedDone = localStorage.getItem("done");
    console.log("Loading task from localStorage", storedTasks);
    console.log("Loading task from localStorage", storedDone);
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
    if (storedDone) {
      setDone(JSON.parse(storedDone));
    }
  }, []);

  useEffect(() => {
    if (tasks.length === 0 && done.length === 0) return;
    console.log("Saving task to localStorage", tasks);
    console.log("Saving task to localStorage", done);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("done", JSON.stringify(done));
  }, [tasks, done]);

  const addTaskHandler = () => {
    const trimHandle = task.trim();
    if (trimHandle === "") return;
    console.log(task);
    if (tasks.includes(trimHandle)) {
      setTask("");
      alert(`${task} Task already exists!`);
      return;
    }
    setTasks([...tasks, trimHandle]);
    setDone([...done, false]);
    setTask("");
  };
  const handleDelete = (index: number) => {
    const confirmed = confirm("Are you sure you want to delete this task?");
    if (confirmed) {
      alert("Task deleted successfully!");
      setTasks((prevTasks) => prevTasks.filter((_, item) => item !== index));
      setDone((prevDone) => prevDone.filter((_, item) => item !== index));
    }
  };

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setEditText(tasks[index]);
  };

  const saveEdit = () => {
    if (editText.trim() === "") return;
    setTasks((prev) =>
      prev.map((t, i) => (i === editingIndex ? editText.trim() : t)),
    );
    setEditingIndex(null);
    setEditText("");
  };

  const completedCount = done.filter(Boolean).length;
  const totalCount = tasks.length;

  const handleClearAll = () => {
    const confirmed = confirm("Are you sure you want to clear all task?");
    if (confirmed) {
      setTasks([]);
      setDone([]);
      setEditingIndex(null);
      setEditText("");
      alert("All tasks cleared successfully!");
    }
  };

  const placeholderText = [
    "What's your plan today?",
    "Add your todo here...",
    "Let's get things done!",
  ];
  let index = useRef(0);
  let charIndex = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const currentText = placeholderText[index.current];
      setPlaceholder(currentText.slice(0, charIndex.current + 1));
      charIndex.current++;

      if (charIndex.current === currentText.length) {
        setTimeout(() => {
          charIndex.current = 0;
          index.current = (index.current + 1) % placeholderText.length;
          setPlaceholder("");
        }, 1000);
      }
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className=" min-h-screen flex justify-center items-center px-0 py-4 sm:px-0 sm:py-0  transition-all duration-300 ease-out font-(--font-poppins)">
        <div className="w-full max-w-sm sm:max-w-md rounded-3xl bg-black/60 backdrop-blur-md border border-white/60 shadow-[0_8px_25px_rgba(0,0,0,0.6)] p-6 sm:p-8 overflow-hidden">
          <h1 className=" font-extrabold text-transparent bg-clip-text bg-linear-to-br from-[#38bdf8] to-[#2563eb] text-2xl sm:text-4xl text-center mb-6 tracking-widest ">
            TODO{" "}
            <span className="text-transparent bg-clip-text  bg-linear-to-br from-white to-black/10 font-extrabold">
              APP
            </span>
          </h1>
          <div className=" flex flex-col sm:flex-row gap-3 mb-6 justify-center items-center">
            <input
              type="text"
              placeholder={placeholder}
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTaskHandler()}
              className="felx-1 h-14 px-10  rounded-2xl bg-black/10 text-white text-xl placeholder:text-slate-400 border placeholder:text-lg animate-pulse border-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-300 transform hover:scale-105 transition-all duration-300 ease-in-out  shadow-lg w-full sm:w-auto "
            />
            <div className="">
              <motion.button
                onClick={addTaskHandler}
                className="h-14 w-14 text-white text-3xl font-bold flex items-center justify-center transform transition duration-300 hover:rotate-180 cursor-pointer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 1.9 }}
              >
                <IoMdAdd />
              </motion.button>
            </div>
          </div>

          <div className="flex justify-between items-center mb-4 px-4">
            <p className="text-white/80 text-sm">
              You have completed
              <span className="font-bold m-2 text-cyan-400">
                {completedCount}
              </span>
              of {totalCount} tasks
            </p>
          </div>

          <div className="space-y-3">
            {tasks.length === 0 && (
              <p className="text-center text-slate-400 text-lg animate-pulse">
                No tasks yet Let’s plan your day
              </p>
            )}
            {tasks
              .map((item, index) => ({ item, index, done: done[index] }))
              .sort((a, b) => Number(a.done) - Number(b.done))
              .map(({ item, index: Index }) => (
                <div
                  className="group m-2 flex flex-col rounded-2xl px-5 py-4 bg-linear-to-r from-white/10 to-white/5 border border-white/20 hover:shadow-[0_0_30px_rgba(56,189,248,0.4)] text-white font-medium text-left backdrop-blur-sm transition-all duration-300 hover:scale-102"
                  key={Index}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <input
                        type="checkbox"
                        checked={done[Index]}
                        onChange={(e) =>
                          setDone((prev) =>
                            prev.map((d, i) =>
                              i === Index ? e.target.checked : d,
                            ),
                          )
                        }
                        className="w-6 h-6 accent-cyan-400 cursor-pointer transition-all duration-200 hover:scale-110"
                      />
                      <span
                        className={`transition-all duration-300 flex-1 ${done[Index] ? "line-through text-cyan-200" : ""}`}
                      >
                        {item}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <motion.button
                        onClick={() => handleEdit(Index)}
                        className="p-2 rounded-full hover:bg-yellow-500/20 transition-all cursor-pointer duration-200  text-yellow-400 hover:scale-110 text-xl"
                        whileHover={{ scale: 1.05 }}
                      >
                        <MdEdit />
                      </motion.button>
                      <motion.button
                        onClick={() => handleDelete(Index)}
                        className="p-2 rounded-full hover:bg-red-500/20 transition-all duration-200 cursor-pointer text-red-400 hover:scale-110 text-xl"
                      >
                        <MdDeleteForever />
                      </motion.button>
                    </div>
                  </div>
                  {editingIndex === Index && (
                    <div className="mt-4 flex justify-center">
                      <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                        className="w-full max-w-xs px-4 py-2 rounded-2xl bg-black/50 text-white border border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/80 transition-all duration-200 text-center "
                        autoFocus
                      />
                      <button
                        onClick={saveEdit}
                        className="ml-2 text-2xl text-green-400 hover:text-green-300 transition-all duration-200 hover:scale-110 cursor-pointer"
                      >
                        <IoMdCheckmarkCircle />
                      </button>
                    </div>
                  )}
                </div>
              ))}
          </div>

          <div className="mt-4 text-center">
            {totalCount > 0 ? (
              <button
                onClick={handleClearAll}
                className="mt-4 w-full sm:w-auto bg-slate-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-3xl transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 cursor-pointer"
              >
                Clear All
              </button>
            ) : (
              <button
                onClick={addTaskHandler}
                className="mt-4 h-14 w-14 bg-slate-500 hover:bg-cyan-600 text-white text-3xl font-bold flex items-center justify-center rounded-full transform transition duration-300 hover:rotate-180 active:scale-90 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <IoMdAdd />
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default TodoApp;
