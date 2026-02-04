export default function Login() {
  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Login to Negi Wears</h2>

        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button>Login</button>

        <p>New user? Sign up</p>
      </div>
    </div>
  );
}
