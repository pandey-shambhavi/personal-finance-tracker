import { useState, useEffect } from "react";
import api from "../api/api";

function TransactionForm({ username, onAdded, editingTransaction, onDoneEditing }) {
  const [type, setType] = useState("EXPENSE");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (editingTransaction) {
      setType(editingTransaction.type);
      setCategory(editingTransaction.category);
      setAmount(editingTransaction.amount);
      setDate(editingTransaction.date);
    }
  }, [editingTransaction]);

  const resetForm = () => {
    setType("EXPENSE");
    setCategory("");
    setAmount("");
    setDate("");
  };

  const handleSubmit = async () => {
    if (editingTransaction) {
      await api.put(`/transactions/${editingTransaction.id}`, { type, category, amount, date });
      onDoneEditing();
    } else {
      await api.post(`/transactions?username=${username}`, { type, category, amount, date });
    }
    resetForm();
    onAdded();
  };

  return (
    <div className="transaction-form">
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="EXPENSE">Expense</option>
        <option value="INCOME">Income</option>
      </select>
      <input placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
      <input placeholder="Amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <button onClick={handleSubmit}>{editingTransaction ? "Update" : "Add"}</button>
      {editingTransaction && (
        <button className="cancel-btn" onClick={() => { onDoneEditing(); resetForm(); }}>Cancel</button>
      )}
    </div>
  );
}

export default TransactionForm;