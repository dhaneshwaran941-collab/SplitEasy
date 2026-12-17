
import { useState } from "react";
import "./App.css";

function App() {
  const [friends, setFriends] = useState([]);
  const [name, setName] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");

  function addFriend() {
    const newName = name.trim();

    if (!newName || friends.length >= 6) return;
    if (friends.some(f => f.toLowerCase() === newName.toLowerCase())) {
      alert("Friend already exists!");
      return;
    }

    setFriends([...friends, newName]);
    setName("");
  }

  function addExpense() {
    if (!description.trim() || Number(amount) <= 0 || !paidBy) {
      alert("Enter valid expense details!");
      return;
    }

    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        description: description.trim(),
        amount: Number(amount),
        paidBy
      }
    ]);

    setDescription("");
    setAmount("");
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter(e => e.id !== id));
  }

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const share = friends.length ? total / friends.length : 0;

  function getPaid(friend) {
    return expenses
      .filter(e => e.paidBy === friend)
      .reduce((sum, e) => sum + e.amount, 0);
  }

  return (
    <div className="container">
      <header>
        <h1>SplitEasy 🍽️</h1>
        <p>Friends Dinner Bill Splitter</p>
      </header>

      <section className="card">
        <h2>1. Add Friends</h2>
        <form onSubmit={e => { e.preventDefault(); addFriend(); }}>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Enter friend's name"
          />
          <button type="submit" disabled={friends.length >= 6}>
            Add Friend
          </button>
        </form>
        <p>Friends: {friends.join(", ") || "No friends added yet"}</p>
        <small>Add between 2 and 6 friends.</small>
      </section>

      <section className="card">
        <h2>2. Add Dinner Expense</h2>
        <form onSubmit={e => { e.preventDefault(); addExpense(); }}>
          <input
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Expense description"
          />

          <input
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="Amount in ₹"
          />

          <select
            value={paidBy}
            onChange={e => setPaidBy(e.target.value)}
          >
            <option value="">Who paid?</option>
            {friends.map(f => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>

          <button type="submit" disabled={friends.length < 2}>
            Add Expense
          </button>
        </form>
      </section>

      <section className="card">
        <h2>3. Expense List</h2>
        {expenses.length === 0 ? (
          <p>No expenses added yet.</p>
        ) : (
          expenses.map(e => (
            <div className="expense" key={e.id}>
              <span>
                {e.description} – ₹{e.amount.toFixed(2)}
                <small> Paid by {e.paidBy}</small>
              </span>
              <button onClick={() => deleteExpense(e.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </section>

      <section className="card">
        <h2>4. Expense Summary</h2>
        <h3>Total Spent: ₹{total.toFixed(2)}</h3>
        <h3>Equal Share: ₹{share.toFixed(2)}</h3>
      </section>

      <section className="card">
        <h2>5. Friends Balance</h2>
        {friends.map(friend => {
          const balance = getPaid(friend) - share;

          return (
            <div className="balance" key={friend}>
              <strong>{friend}</strong>
              <span>
                {balance > 0
                  ? `Gets back ₹${balance.toFixed(2)}`
                  : balance < 0
                  ? `Owes ₹${Math.abs(balance).toFixed(2)}`
                  : "Settled"}
              </span>
            </div>
          );
        })}
      </section>

      <footer>SplitEasy © 2026 | Made for Friends</footer>
    </div>
  );
}

export default App;
