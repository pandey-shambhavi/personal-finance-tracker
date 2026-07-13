import { useEffect, useState } from "react";
import api from "../api/api";
import TransactionForm from "./TransactionForm";

function TransactionList({ username, onLogout }) {
  const [transactions, setTransactions] = useState([]);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const fetchData = async () => {
    const res = await api.get(`/transactions?username=${username}`);
    setTransactions(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    await api.delete(`/transactions/${id}`);
    fetchData();
  };

  const income = transactions.filter(t => t.type === "INCOME").reduce((a, b) => a + b.amount, 0);
  const expense = transactions.filter(t => t.type === "EXPENSE").reduce((a, b) => a + b.amount, 0);

  return (
    <div className="dashboard">
      <div className="top-bar">
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </div>
      <div className="balance-card">
        <p className="balance-label">Current Balance</p>
        <h1 className={income - expense >= 0 ? "positive" : "negative"}>
          ₹{income - expense}
        </h1>
      </div>
      <TransactionForm
        username={username}
        onAdded={fetchData}
        editingTransaction={editingTransaction}
        onDoneEditing={() => setEditingTransaction(null)}
      />
      <ul>
        {transactions.map(t => (
          <li key={t.id} className={t.type === "INCOME" ? "income-row" : "expense-row"}>
            <span>{t.date}</span>
            <span>{t.category}</span>
            <span>{t.type}</span>
            <span>₹{t.amount}</span>
            <span className="row-actions">
              <button className="edit-btn" onClick={() => setEditingTransaction(t)}>Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(t.id)}>Delete</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;  