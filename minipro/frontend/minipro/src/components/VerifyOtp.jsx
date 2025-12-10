/*import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();
  const { username } = location.state || {};

  const [otp, setOtp] = useState("");

  const handleVerify = async () => {
    if (!otp) return alert("Enter OTP");

    try {
      const res = await axios.post("http://localhost:5000/verify-otp", { username, otp });
      alert(res.data.message);
      navigate("/"); // go to login
    } catch (err) {
      alert(err.response?.data?.message || "Verification failed");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#6a4ff7" }}>
      <div style={{ width: "400px", background: "#0fa36b", padding: "30px", borderRadius: "20px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <h2 style={{ color: "white" }}>Enter OTP</h2>
        <input
          style={{ width: "70%", padding: "10px", margin: "10px 0", borderRadius: "10px", border: "none" }}
          type="text"
          placeholder="OTP"
          value={otp}
          onChange={e => setOtp(e.target.value)}
        />
        <button
          style={{ width: "70%", padding: "10px", marginTop: "10px", borderRadius: "10px", border: "none", background: "white", color: "#0fa36b", fontWeight: "bold", cursor: "pointer" }}
          onClick={handleVerify}
        >
          Verify OTP
        </button>
      </div>
    </div>
  );
}

export default VerifyOtp;*/



/*import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function VerifyOTP({ username }) {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");

  const handleVerify = async () => {
    if (!otp) return alert("Enter OTP");

    try {
      const res = await axios.post("http://localhost:5000/verify-otp", { username, otp });
      alert(res.data.message);
      navigate("/"); // Go to login after successful verification
    } catch (err) {
      alert(err.response?.data?.message || "Verification failed");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Enter OTP sent to your email</h2>
      <input value={otp} onChange={e => setOtp(e.target.value)} placeholder="OTP" />
      <button onClick={handleVerify}>Verify OTP</button>
    </div>
  );
}

export default VerifyOTP;
*/


import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();

  const username = location.state?.username || "";
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // Verify OTP
  const handleVerify = async () => {
    if (!otp) return alert("Enter OTP");
    if (!username) return alert("Username missing");

    try {
      const res = await axios.post("http://localhost:5000/verify-otp", {
        username,
        otp
      });
      alert(res.data.message);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Verification failed");
    }
  };

  // Resend OTP
  const handleResend = async () => {
    if (!username) return alert("Username missing");

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/resend-otp", {
        username
      });
      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to resend OTP");
    }
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#6a4ff7" }}>
      <div style={{ width: "400px", background: "#0fa36b", padding: "30px", borderRadius: "20px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <h2 style={{ color: "white" }}>Enter OTP</h2>

        <input
          style={{ width: "70%", padding: "10px", margin: "10px 0", borderRadius: "10px", border: "none" }}
          type="text"
          placeholder="OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button
          style={{ width: "70%", padding: "10px", marginTop: "10px", borderRadius: "10px", border: "none", background: "white", color: "#0fa36b", fontWeight: "bold", cursor: "pointer" }}
          onClick={handleVerify}
        >
          Verify OTP
        </button>

        <button
          style={{ width: "70%", padding: "10px", marginTop: "10px", borderRadius: "10px", border: "none", background: "#ffffffcc", color: "#0fa36b", fontWeight: "bold", cursor: "pointer" }}
          onClick={handleResend}
          disabled={loading}
        >
          {loading ? "Sending..." : "Resend OTP"}
        </button>
      </div>
    </div>
  );
}

export default VerifyOtp;
