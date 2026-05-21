import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>Profile</h2>
        <p>Username: {user.username}</p>
        <p>Role: {user.role}</p>

        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    </>
  );
};

export default Profile;