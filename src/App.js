import React, { useState } from "react";
import "./App.css";

function App() {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  const addExpense = () => {

    if(title === "" || amount === "") return;

    const newExpense = {
      id: Date.now(),
      title: title,
      amount: Number(amount)
    };

    setExpenses([...expenses, newExpense]);

    setTitle("");
    setAmount("");
  };

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (

    <div className="container">

      <h1>💰 Expense Tracker</h1>

      <div className="input-box">

        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={addExpense}>Add</button>

      </div>

      <ul>
        {expenses.map((exp) => (
          <li key={exp.id}>
            {exp.title} <span>Rs {exp.amount}</span>
          </li>
        ))}
      </ul>

      <h2>Total: Rs {total}</h2>

    </div>
  );
}

export default App;