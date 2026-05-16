import React, { useState } from "react";

function Tasbih() {
  const [count, setCount] = useState(0);

  const handleAdd = () => setCount(count + 1);
  const handleReset = () => setCount(0);

  return (
    <div style={styles.container}>
      <div style={styles.display}>{count.toString().padStart(2, "0")}</div>
      <button style={styles.addButton} onClick={handleAdd}>
        +
      </button>
      <button style={styles.resetButton} onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "50px",
    gap: "20px",
    fontFamily: "Arial, sans-serif",
  },
  display: {
    fontSize: "48px",
    width: "120px",
    textAlign: "center",
    backgroundColor: "#00ff44",
    color: "#000",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
    fontWeight: "bold",
  },
  addButton: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    fontSize: "48px",
    backgroundColor: "#222",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
  },
  resetButton: {
    marginTop: "10px",
    padding: "10px 20px",
    borderRadius: "8px",
    fontSize: "20px",
    backgroundColor: "#888",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
};

export default Tasbih;