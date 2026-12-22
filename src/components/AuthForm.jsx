import { useState } from "react";
import "./AuthForm.css";

function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleModeChange() {
    setIsLogin(!isLogin);
    setPassword("");
    setConfirmPassword("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    setError("");

    if (!isLogin && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (isLogin) {
      console.log("Logging In");
    } else {
      console.log("Creating Account");
    }
  }

  return (
    <div className="auth-container">
      <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>

      <form className="auth-form" onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={isLogin ? "current-password" : "new-password"}
          required
        />

        {!isLogin && (
          <>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </>
        )}
        {error && (
          <p className="auth-error" role="alert">
            {error}
           </p>
        )}
        <button type="submit">{isLogin ? "Log In" : "Create Account"}</button>
      </form>

      <p className="auth-toggle">
        {isLogin ? "Don't have an account?" : "Already have an account?"}
        <button type="button" onClick={handleModeChange}>
          {isLogin ? "Sign Up" : "Log In"}
        </button>
      </p>
    </div>
  );
}

export default AuthForm;
