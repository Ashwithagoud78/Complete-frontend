import { useState } from "react";
import axios from "axios";

function Login() {
  const [data, setData] = useState({ email: "", password: "" });

  const handleLogin = async () => {
    const res = await axios.post("http://localhost:5000/api/login", data);
    alert(res.data);
    if (res.data === "Login Success") {
      window.location = "/dashboard";
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Email" onChange={e => setData({...data, email: e.target.value})} />
      <input placeholder="Password" type="password" onChange={e => setData({...data, password: e.target.value})} />
      <button onClick={handleLogin}>Login</button>
      <br />
      <a href="/register">Register</a>
    </div>
  );
}

export default Login;