import { useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import { FormButton, FormInput, FormLabel, FormMessage, FormSection } from "@/lib/components";
import { useAppContext } from "@/lib/context";
import type { User } from "@/lib/types";
import { createDifferentUser, createUser, loginAsUser, logout } from "@/lib/helpers";

const LoginPage = () => {
  const navigate = useNavigate();
  const { user, setUser, username, setUsername, isLoggedIn, setIsLoggedIn, setIsAdmin } = useAppContext();
  const [error, setError] = useState("");
  const [existingUser, setExistingUser] = useState<User | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loginState = { setUser, setUsername, setIsAdmin, setIsLoggedIn, navigate };
  const handleLogin = (user: User) => loginAsUser(user, loginState);
  const handleCreateUser = (submitEvent: SubmitEvent<HTMLFormElement>) =>
    void createUser(submitEvent, { ...loginState, username, setError, setIsSubmitting, setExistingUser });
  const handleLogout = () => logout({ setUser, setUsername, setIsAdmin, setIsLoggedIn });
  const handleCreateDifferentUser = () => createDifferentUser(setExistingUser, setUsername, setError);

  if (isLoggedIn && username) {
    return (
      <section className="mx-auto max-w-xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="login-title">
        <header className="mb-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand dark:text-brand">Welcome</p>
          <h1 id="login-title" className="mt-2 text-4xl font-black tracking-tight text-ink dark:text-ink">
            Account
          </h1>
        </header>
        <FormSection>
          <p className="font-bold text-ink dark:text-ink">
            You are logged in as <strong>{user?.username ?? username}</strong>.
          </p>
          <FormButton type="button" variant="primary" className="mx-auto mt-5 block" onClick={handleLogout}>
            Log out
          </FormButton>
        </FormSection>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="login-title">
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand dark:text-brand">Welcome</p>
        <h1 id="login-title" className="mt-2 text-4xl font-black tracking-tight text-ink dark:text-ink">
          Log in
        </h1>
        <p className="mt-3 leading-7 text-body dark:text-body">Choose a username to create your account.</p>
        <p className="mt-3 leading-7 text-body dark:text-body">As this is a simple app we use usernames instead of full logins. Please create a unique username.</p>
      </header>

      <FormSection>
        <form onSubmit={handleCreateUser}>
          <FormLabel htmlFor="username">Username</FormLabel>
          <FormInput
            id="username"
            name="username"
            autoComplete="username"
            maxLength={64}
            required
            value={username ?? ""}
            onChange={(changeEvent) => {
              setExistingUser(null);
              setUsername(changeEvent.target.value);
            }}
          />
          {!existingUser && (
            <FormButton type="submit" variant="primary" disabled={isSubmitting} className="mt-5">
              {isSubmitting ? "Creating…" : "Create"}
            </FormButton>
          )}
          {existingUser && (
            <div className="mt-4 space-y-3">
              <FormMessage kind="notice">This user exists. Is this you?</FormMessage>
              <div className="flex flex-wrap gap-3">
                <FormButton type="button" onClick={handleCreateDifferentUser}>
                  Create a new user
                </FormButton>
                <FormButton type="button" variant="primary" onClick={() => handleLogin(existingUser)}>
                  Yes that's me
                </FormButton>
              </div>
            </div>
          )}
          {error && (
            <FormMessage kind="error" className="mt-4">
              {error}
            </FormMessage>
          )}
        </form>
      </FormSection>
    </section>
  );
};

export default LoginPage;
