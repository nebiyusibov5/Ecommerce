import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
const Login = () => {
  const [credential, setCredential] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const handleChange = (e) => {
    setCredential({ ...credential, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!credential.email || !credential.password) {
      setError(" xanalari doldurun!");
      return;
    }
    alert("sisteme ugurla daxil oldunuz");
    navigate("/");
  };

  return (
    <div>
      {error && <p>{error}</p>}
      <form action="" onSubmit={handleSubmit}>
        <h2>daxil ol</h2>
        <div>
          <label>email:</label>
          <input
            onChange={handleChange}
            type="email"
            name="email"
            placeholder="emailinizi daxil edin"
            value={credential.email}
          />
        </div>
        <div>
          <label>password:</label>
          <input
            onChange={handleChange}
            type="password"
            name="password"
            placeholder="*********"
            value={credential.password}
          />
        </div>
        <button type="submit">daxil ol</button>
        <p className="auth-redirect">
          Hesabınız yoxdur? <Link to="/register">Qeydiyyatdan keçin</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
