
import { use, useState } from "react";
import { useNavigate } from "react-router-dom";  
import "./Form.css"; 
import { getAuth , signInWithEmailAndPassword } from "firebase/auth";


function Login(){
  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");
  
  let auth = getAuth();
  let nav = useNavigate();
  let handleSubmit = (event)=>{
        event.preventDefault();
        signInWithEmailAndPassword(auth,username,password)
        .then(()=>{
          alert("Login Successful");
          nav("/home"); //DOT MAT MAR
        })
        .catch((error)=>alert(error))
        .finally(()=>{
          setUsername("");
          setPassword("");
        })
  }  // FORM PE CALL KAR 

  return (
    <div className="container">
      <div className="form-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary">Login</button>

      
          <div className="button-group">
            <button 
              type="button" 
              className="btn-forgot"
              onClick={()=>nav("/forgot")}
            >
              Forgot Password
            </button>

            <button
              type="button"
              className="btn-signup"
              onClick={()=>nav("/")}
            >
              Signup
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;