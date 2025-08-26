import { Form, Link, useActionData, useNavigate } from "react-router-dom";
import FormInput from "../components/FormInput";


import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { login } from "../app/features/userSlice";

export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  return data;
}

function Register() {
  const user = useActionData();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      dispatch(login(user));
      navigate("/login");
    }
  }, [user, dispatch, navigate]);

  return (
    <div className="container">
      <h1>Register</h1>

      <Form method="post">
        <FormInput type="text" label="Name" name="name" />
        <FormInput type="email" label="Email" name="email" />
        <FormInput type="password" label="Password" name="password" />
        <button type="submit">Register</button>
      </Form>

      <p>
        If you have an account, please <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Register;
