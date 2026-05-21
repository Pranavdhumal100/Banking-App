import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTransactions } from "../redux/transactionSlice";
import Navbar from "../components/Navbar";
import "../assets/styles/transaction.css";

const Transactions = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.transactions);

  useEffect(() => {
    dispatch(fetchTransactions());
  }, [dispatch]);

  return (
    <>
      <Navbar />

      <div className="transactions">
        <h2>Transaction History</h2>

        {loading ? (
          <p>Loading...</p>
        ) : (
          data.map((txn) => (
            <div key={txn.id} className="txn-card">
              <p>{txn.type}</p>
              <p>₹{txn.amount}</p>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default Transactions;