import { useCallback, useState } from "react";
import { useAuth } from "./useAuth";

export function useLoginForm() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = useCallback(async () => {
    if (!email.trim() || !password) return;
    setIsSubmitting(true);
    try {
      await login({ email: email.trim(), password });
    } finally {
      setIsSubmitting(false);
    }
  }, [email, password, login]);

  return { email, setEmail, password, setPassword, isSubmitting, submit };
}
