import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TextField, Button, MenuItem, ToggleButtonGroup, ToggleButton } from "@mui/material";
import AuthShell from "../components/AuthShell";
import { useAuth } from "../context/AuthContext";
import { BLOOD_GROUPS } from "../api";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();

  const [f, setF] = useState({
    role: "customer",
    name: "",
    email: "",
    password: "",
    phone: "",
    city: "",
    address: "",
    bloodGroup: ""
  });

  const [errors, setErrors] = useState({});

  const set = (k) => (e) => {
    setF({ ...f, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: "" });
  };

  const personal = ["customer", "donor"].includes(f.role);

  const validate = () => {
    let tempErrors = {};
    let isValid = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(f.email)) {
      tempErrors.email = "Please enter a valid email address.";
      isValid = false;
    }

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/;
    if (!passwordRegex.test(f.password)) {
      tempErrors.password = "Password must be at least 6 characters, including a number and a letter.";
      isValid = false;
    }

    const phoneRegex = /^\d{10}$/;
    if (f.phone && !phoneRegex.test(f.phone)) {
      tempErrors.phone = "Phone number must be exactly 10 digits.";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const submit = (e) => {
    e.preventDefault();
    if (validate()) {
      register({ ...f, bloodGroup: f.bloodGroup || undefined })
        .then(() => nav("/"))
        .catch(() => { });
    }
  };

  return (
    <AuthShell title="Create your account">
      <form onSubmit={submit} className="flex flex-col gap-3">
        <ToggleButtonGroup
          exclusive
          size="small"
          value={f.role}
          onChange={(e, v) => {
            if (v) {
              setF({ ...f, role: v, bloodGroup: "" });
              setErrors({});
            }
          }}
          className="flex-wrap"
        >
          {["customer", "donor", "hospital", "organization"].map((r) =>
            <ToggleButton key={r} value={r}>
              {r === "customer" ? "Patient" : r}
            </ToggleButton>
          )}
        </ToggleButtonGroup>

        <TextField
          size="small"
          label={personal ? "Full name" : f.role === "hospital" ? "Hospital name" : "Organization name"}
          required
          value={f.name}
          onChange={set("name")}
        />

        <TextField
          size="small"
          label="Email"
          type="email"
          required
          value={f.email}
          onChange={set("email")}
          error={!!errors.email}
          helperText={errors.email}
        />

        <TextField
          size="small"
          label="Password"
          type="password"
          required
          value={f.password}
          onChange={set("password")}
          error={!!errors.password}
          helperText={errors.password}
        />

        <div className="flex gap-3">
          <TextField
            size="small"
            label="Phone"
            fullWidth
            value={f.phone}
            onChange={set("phone")}
            error={!!errors.phone}
            helperText={errors.phone}
          />
          <TextField size="small" label="City" fullWidth required value={f.city} onChange={set("city")} />
        </div>

        <TextField size="small" label="Address" value={f.address} onChange={set("address")} />

        {personal &&
          <TextField
            size="small"
            select label="Blood group"
            required={f.role === "donor"}
            value={f.bloodGroup}
            onChange={set("bloodGroup")}
          >
            {BLOOD_GROUPS.map((b) => <MenuItem key={b} value={b}>{b}</MenuItem>)}
          </TextField>
        }

        <Button type="submit" variant="contained" size="large">Register</Button>

        <p className="text-sm text-center">Have an account? <Link to="/login">Login</Link></p>

      </form>
    </AuthShell>
  );
}