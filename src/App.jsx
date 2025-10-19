import { useState } from "react";
import { LinkedList } from "./LinkedList";

function App() {
  const [list] = useState(new LinkedList());
  const [input, setInput] = useState("");
  const [nodes, setNodes] = useState([]);

  const addNode = () => {
    if (input.trim() === "") return;
    list.add(input);
    setNodes(list.toArray());
    setInput("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Линейный связный список</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Введите значение"
      />
      <button onClick={addNode}>Добавить узел</button>

      <div style={{ marginTop: "20px" }}>
        {nodes.length === 0 ? (
          <p>Список пуст</p>
        ) : (
          <div style={{ display: "flex", justifyContent: "center" }}>
            {nodes.map((val, i) => (
              <div
                key={i}
                style={{
                  border: "1px solid black",
                  padding: "10px",
                  margin: "5px",
                  borderRadius: "5px",
                }}
              >
                {val}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

