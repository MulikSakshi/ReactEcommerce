import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast, Bounce } from "react-toastify";

const LoginPage = ({ setLoggedUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [regUser, setRegUser] = useState(null);

  const navigate = useNavigate();

  // get registered user
  function fetchData() {
    const data = localStorage.getItem("user81");

    if (data) {
      setRegUser(JSON.parse(data));
    } else {
      setRegUser(null);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  function handleLogin(e) {
    e.preventDefault();

    if (!regUser) {
      toast.error("No user found, please register first");
      return;
    }

    if (email === regUser.email && password === regUser.password) {
      setLoggedUser(regUser);

      localStorage.setItem("loggedUser", JSON.stringify(regUser));

      toast.success("Login successfully");

      navigate("/dashboard");
    } else {
      toast.error("Invalid email or password");
    }
  }

  return (
    <div className="container w-50 p-5 mt-5 bg-info rounded">
      <h3>Login here...</h3>

      <form onSubmit={handleLogin}>
        <div className="form-floating mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="name@example.com"
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Email address</label>
        </div>

        <div className="form-floating mb-5">
          <input
            type="password"
            className="form-control"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <label>Password</label>
        </div>

        <button type="submit" className="btn btn-primary">
          Login
        </button>

        <Link to="/register" className="ms-3">
          If not registered
        </Link>
      </form>

      <ToastContainer
        position="top-center"
        autoClose={3000}
        theme="colored"
        transition={Bounce}
      />
    </div>
  );
};

export default LoginPage;