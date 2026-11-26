import { useMutation } from "@apollo/client";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SIGNUP } from "../../api/auth";
import { client } from "../../api/client";
import styles from "../../components/authForm.module.css";
import { useAuthStore } from "../../store/auth";
import { messageOf } from "../../utils/errors";
import { EMAIL_MAX, NAME_MAX, PASSWORD_MAX, PASSWORD_MIN, signupError } from "../../utils/signup";

export function SignUpPage() {
  const navigate = useNavigate();
  const setToken = useAuthStore((state) => state.setToken);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [invalid, setInvalid] = useState<string | null>(null);
  const [signup, signupState] = useMutation(SIGNUP);

  return (
    <form
      className={styles.card}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const problem = signupError({ name, email, password });
        setInvalid(problem);
        if (problem) {
          return;
        }
        signup({ variables: { name: name.trim(), email: email.trim(), password } })
          .then(async (result) => {
            setToken(result.data.signup.token);
            await client.clearStore();
            navigate("/");
          })
          .catch(() => {});
      }}
    >
      <h1>Sign up</h1>
      <input aria-label="Name" placeholder="Name" value={name} maxLength={NAME_MAX} onChange={(event) => setName(event.target.value)} required />
      <input aria-label="Email" placeholder="Email" type="email" value={email} maxLength={EMAIL_MAX} onChange={(event) => setEmail(event.target.value)} required />
      <input aria-label="Password" placeholder={`Password (min ${PASSWORD_MIN} characters)`} type="password" value={password} maxLength={PASSWORD_MAX} onChange={(event) => setPassword(event.target.value)} required />
      <button type="submit" disabled={signupState.loading}>Create account</button>
      {invalid && <p className={styles.error}>{invalid}</p>}
      {!invalid && signupState.error && <p className={styles.error}>{messageOf(signupState.error)}</p>}
      <p className={styles.switch}>
        Have an account? <Link className={styles.link} to="/login">Log in</Link>
      </p>
    </form>
  );
}
