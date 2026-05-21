import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../redux/authSlice";
import { setInitialBalance } from "../redux/bankSlice";
import { Formik, Form, Field } from "formik";
import "../assets/styles/auth.css";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="login-container">
      <h2>Bank Login</h2>

      <Formik
        initialValues={{ username: "", password: "" }}
        onSubmit={(values) => {
          dispatch(login(values));

          // set balance
          dispatch(setInitialBalance(values.username));

          navigate("/dashboard");
        }}
      >
        <Form className="login-form">
          <Field name="username" placeholder="Username" />
          <Field name="password" type="password" placeholder="Password" />

          <button type="submit">Login</button>
        </Form>
      </Formik>
    </div>
  );
};

export default Login;