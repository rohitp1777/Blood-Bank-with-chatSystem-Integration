import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TextField, Button } from "@mui/material";
import AuthShell from "../components/AuthShell";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    let isValid = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(f.email)) {
      tempErrors.email = "Please enter a valid email address.";
      isValid = false;
    }

    if (!f.password) {
      tempErrors.password = "Password is required.";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const submit = (e) => {
    e.preventDefault();
    if (validate()) {
      login(f)
        .then(() => nav("/"))
        .catch(() => { });
    }
  };

  return (
    <AuthShell title="Sign in to your account">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <TextField
          label="Email"
          type="email"
          required
          value={f.email}
          onChange={(e) => {
            setF({ ...f, email: e.target.value });
            if (errors.email) setErrors({ ...errors, email: "" });
          }}
          error={!!errors.email}
          helperText={errors.email}
        />
        <TextField
          label="Password"
          type="password"
          required
          value={f.password}
          onChange={(e) => {
            setF({ ...f, password: e.target.value });
            if (errors.password) setErrors({ ...errors, password: "" });
          }}
          error={!!errors.password}
          helperText={errors.password}
        />
        <Button type="submit" variant="contained" size="large">Login</Button>
        <p className="text-sm text-center">No account? <Link to="/register">Register</Link></p>
      </form>
    </AuthShell>
  );
}