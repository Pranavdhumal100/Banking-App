import { useSelector, useDispatch } from "react-redux";
import { deposit, withdraw } from "../redux/bankSlice";
import { useState } from "react";
import Navbar from "../components/Navbar";
import "../assets/styles/dashboard.css";

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const { balance } = useSelector((state) => state.bank);

  const dispatch = useDispatch();
  const [amount, setAmount] = useState("");

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h2>Welcome, {user.username}</h2>
        <p>Role: {user.role}</p>

        <h3>Account Balance: ₹{balance}</h3>

        {/* USER CONTROLS */}
        {user.role === "USER" && (
          <div className="actions">
            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <button onClick={() => dispatch(deposit(amount))}>
              Deposit
            </button>

            <button onClick={() => dispatch(withdraw(amount))}>
              Withdraw
            </button>
          </div>
        )}

        {/* ADMIN CONTROLS */}
        {user.role === "ADMIN" && (
          <div className="admin-panel">
            <h3>Admin Controls (Dummy UI)</h3>
            <button>View All Users</button>
            <button>Freeze Account</button>
            <button>Generate Reports</button>
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;