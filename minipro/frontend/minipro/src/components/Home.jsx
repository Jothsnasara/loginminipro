import React from "react";
import { useLocation } from "react-router-dom";

function Home() {
  const location = useLocation();
  const user = location.state?.user;

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
      {user ? <h1>Welcome, {user.name}!</h1> : <h1>Welcome to Home Page</h1>}
    </div>
  );
}

export default Home;
