import { useEffect, useRef, useState } from "react";
import "./App.css";

function useLocalStorage(Key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(Key);
    return saved ? JSON.parse(saved) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(Key, JSON.stringify(value));
  }, [Key, value]);

  return [value, setValue];
}
function App() {
  const [todos, setTodos] = useLocalStorage("Task", []);
  const inputRef = useRef();

  const AddBtn = () => {
    const value = inputRef.current.value;
    if (!value) return;
    const newItem = { completed: false, value };
    setTodos([...todos, newItem]);
    inputRef.current.value = "";
  };

  const handleItemDone = (index) => {
    const newTodos = [...todos];
    console.log(newTodos);
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const handleItemDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <>
      <div className="App">
        <h2>To Do List</h2>
        <div className="container">
          <input ref={inputRef} />
          <button onClick={AddBtn}>Add</button>
        </div>
        <ul>
          {todos.map(({ value, completed }, index) => {
            return (
              <li key={index}>
                <span
                  onClick={() => handleItemDone(index)}
                  className={completed ? "completed" : ""}
                >
                  {" "}
                  {value}
                </span>
                <button
                  className="delete"
                  onClick={() => handleItemDelete(index)}
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export default App;
