import { useCallback, useState } from "react";
import { useAuth } from "./useAuth";

export function useRegisterForm() {
  const { register } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = useCallback(async () => {
    if (!username.trim() || !email.trim() || !password) return;
    setIsSubmitting(true);
    try {
      await register({
        email: email.trim(),
        username: username.trim(),
        password,
      });
    } finally {
      setIsSubmitting(false);
    }
  }, [username, email, password, register]);

  return {
    username,
    setUsername,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    isSubmitting,
    submit,
  };
}
