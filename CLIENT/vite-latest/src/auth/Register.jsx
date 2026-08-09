import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
const Register = () => {
  const [data, setData] = useState({
    userName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = async (e) => {
    setError("");
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!data.userName || !data.lastName || !data.email || !data.password) {
      setError("zəhmət olmasa bütün xanaları doldurun");
      return;
    }
    if (data.password.length < 6) {
      setError("parol en azi 6 simvoldan ibaret olmalidir");
      return;
    }
    if (data.password !== data.confirmPassword) {
      setError("parollar ust uste dusmur");
      return;
    }
    alert("qeydiyyat ugurla tamamlandi");
    navigate("/login");
  };
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <h2>qeydiyyat(register)</h2>
        {error && <p className="error-message">{error}</p>}

        <div className="form-group">
          <label>istifadeci adi:</label>
          <input
            type="text"
            name="userName"
            value={data.userName}
            onChange={handleChange}
            placeholder="adinizi daxil edin"
          />
        </div>
        <div className="form-group">
          <label>istifadeci soyadi:</label>
          <input
            type="text"
            name="lastName"
            value={data.lastName}
            onChange={handleChange}
            placeholder="soyadinizi daxil edin"
          />
        </div>
        <div className="form-group">
          <label>istifadeci emaili:</label>
          <input
            type="email"
            name="email"
            value={data.email}
            onChange={handleChange}
            placeholder="emailinizi daxil edin"
          />
        </div>
        <div className="form-group">
          <label>parolunuzu daxil edin:</label>
          <input
            type="password"
            name="password"
            value={data.password}
            onChange={handleChange}
            placeholder="parolu daxil edin"
          />
        </div>
        <div className="form-group">
          <labe>parolunuzu tekrar daxil edin:</labe>
          <input
            type="password"
            name="confirmPassword"
            value={data.confirmPassword}
            onChange={handleChange}
            placeholder="parolu yeniden daxil edin"
          />
        </div>
        <button type="submit" className="auth-btn">
          Qeydiyyatdan Keç
        </button>

        <p className="auth-redirect">
          Hesabınız var? <Link to="/login">Daxil olun</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
