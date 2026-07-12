
import { useNavigate } from "react-router-dom";
import "./Form.css";
import { getAuth, reauthenticateWithCredential, EmailAuthProvider, deleteUser, onAuthStateChanged, updatePassword } from "firebase/auth";
import { useState, useEffect } from "react";

function Profile(){

  let auth = getAuth();
  let nav = useNavigate();

  let [activeTab, setActiveTab] = useState(null);

  useEffect(()=>{
    let unsubscribe = onAuthStateChanged(auth,(user)=>{
      if(!user) nav("/login");
    });
    return ()=>unsubscribe();
  } , [] );

  let handleDeleteDetails = () => {
    setActiveTab("delete");
  };

  let handleChangePassword = () => {
    setActiveTab("changePassword");
  };

  let handleSubmit = async (event) => {
    event.preventDefault();

    if(activeTab === "changePassword")
    {
      let newPassword = event.target.newPassword.value;
      let confirmPassword = event.target.confirmPassword.value;

      if(newPassword !== confirmPassword)
      {
        alert("Not Same");
        return;
      }

      updatePassword(auth.currentUser, newPassword)
      .then(()=>{
        alert("Password Changed Successful");
        setActiveTab(null);
      })
      .catch((error)=>alert(error))
      return;
    }

    if(activeTab === "delete")
    {
      if(event.target.confirmText.value !== "CONFIRM")
      {
        alert("Type CONFIRM to delete");
        return;
      }
      deleteUser(auth.currentUser)
      .then(()=>{
        alert("Account Deleted");
        nav("/login");
      })
      .catch((error)=>alert(error))
    }
  };

  let handleBackToHome = () => {
    nav("/home");
  };

  return (
    <div className="container">
      <div className="form-box">
        <h2>My Profile</h2>

        <div className="button-group">
          <button className="btn-warning" onClick={handleChangePassword}>
            Change Password
          </button>

          <button className="btn-danger" onClick={handleDeleteDetails}>
            Delete Details
          </button>
        </div>

        {activeTab === "changePassword" && (
          <form className="profile-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                name="newPassword"
                placeholder="Enter your new password"
                required
              />
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your new password"
                required
              />
            </div>
            <button type="submit" className="btn-warning w-100">
              Change Password
            </button>
          </form>
        )}

        {activeTab === "delete" && (
          <form className="profile-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Confirm Deletion</label>
              <p className="helper-text">
                Are you sure you want to delete your account? This action cannot be undone.
              </p>
              <p className="helper-text small">
                Type <strong>CONFIRM</strong> in the box below to proceed.
              </p>
              <input
                type="text"
                name="confirmText"
                placeholder="Type CONFIRM to delete"
                required
              />
            </div>
            <button type="submit" className="btn-danger w-100">
              Delete Account
            </button>
          </form>
        )}

        <button className="btn-secondary w-100 mt-20" onClick={handleBackToHome}>
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default Profile;
