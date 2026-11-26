import { useMutation } from "@apollo/client";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LOGIN } from "../../api/auth";
import { client } from "../../api/client";
import styles from "../../components/authForm.module.css";
import { useAuthStore } from "../../store/auth";
import { messageOf } from "../../utils/errors";

export function LogInPage() {
  const navigate = useNavigate();
  const setToken = useAuthStore((state) => state.setToken);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [login, loginState] = useMutation(LOGIN);

  return (
    <form
      className={styles.card}
      onSubmit={(event) => {
        event.preventDefault();
        login({ variables: { email, password } })
          .then(async (result) => {
            setToken(result.data.login.token);
            await client.clearStore();
            navigate("/");
          })
          .catch(() => {});
      }}
    >
      <h1>Log in</h1>
      <input aria-label="Email" placeholder="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
      <input aria-label="Password" placeholder="Password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
      <button type="submit" disabled={loginState.loading}>Log in</button>
      {loginState.error && <p className={styles.error}>{messageOf(loginState.error)}</p>}
      <p className={styles.switch}>
        New here? <Link className={styles.link} to="/signup">Sign up</Link>
      </p>
    </form>
  );
}
