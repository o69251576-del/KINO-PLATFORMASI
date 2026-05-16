import React, { useState, useEffect } from "react";

function Tasbih() {
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem("tasbih_count");
    return saved ? Number(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem("tasbih_count", count);
  }, [count]);

  const handleAdd = () => setCount(count + 1);
  const handleReset = () => setCount(0);

  return (
    <div style={styles.wrapper}>
      <div style={styles.body}>
        <div style={styles.display}>
          {count.toString().padStart(2, "0")}
        </div>

        <button style={styles.resetBtn} onClick={handleReset}></button>
        <button style={styles.addBtn} onClick={handleAdd}></button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#ddd",
  },
  body: {
    width: "220px",
    height: "320px",
    background: "linear-gradient(#333, #000)",
    borderRadius: "120px",
    position: "relative",
  },
  display: {
    position: "absolute",
    top: "30px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "120px",
    height: "60px",
    background: "#00ff44",
    borderRadius: "8px",
    fontSize: "32px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "bold",
  },
  resetBtn: {
    position: "absolute",
    top: "110px",
    right: "30px",
    width: "25px",
    height: "25px",
    borderRadius: "50%",
    background: "#ccc",
    border: "none",
    cursor: "pointer",
  },
  addBtn: {
    position: "absolute",
    bottom: "40px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    background: "#999",
    border: "none",
    cursor: "pointer",
  },
};

export default Tasbih;