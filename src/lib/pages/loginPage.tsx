import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { usersApi } from "@/lib/api";
import { FormButton, FormInput, FormLabel, FormMessage, FormSection } from "@/lib/components";
import { useAppContext } from "@/lib/context";
import type { User } from "@/lib/types";
import { deleteCookie, setCookie } from "@/lib/helpers";
import { USERNAME_COOKIE_NAME } from "@/lib/context/app/useContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { username, setUsername, isLoggedIn, setIsLoggedIn, setIsAdmin } = useAppContext();
  const [error, setError] = useState("");
  const [existingUser, setExistingUser] = useState<User | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loginAsUser = (user: User) => {
    setUsername(user.username);
    setIsAdmin(user.isAdmin);
    setIsLoggedIn(true);
    setCookie(USERNAME_COOKIE_NAME, user.username, { maxAge: 31536000, sameSite: "Lax" });
    navigate(-1);
  };

  const createUser = async (submitEvent: FormEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const result = await usersApi.createUser(username ?? "");
      if (result.created) loginAsUser(result.user);
      else setExistingUser(result.user);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not create user.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const logout = () => {
    setUsername(null);
    setIsAdmin(false);
    setIsLoggedIn(false);
    deleteCookie(USERNAME_COOKIE_NAME);
  };

  const createDifferentUser = () => {
    setExistingUser(null);
    setUsername("");
    setError("");
  };

  if (isLoggedIn && username) {
    return (
      <section className="mx-auto max-w-xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="login-title">
        <header className="mb-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#d96800] dark:text-[#ff9d2f]">Welcome</p>
          <h1 id="login-title" className="mt-2 text-4xl font-black tracking-tight text-[#14213d] dark:text-[#f5f5f5]">
            Account
          </h1>
        </header>
        <FormSection>
          <p className="font-bold text-[#14213d] dark:text-[#f5f5f5]">
            You are logged in as <strong>{username}</strong>.
          </p>
          <FormButton type="button" variant="primary" className="mx-auto mt-5 block" onClick={logout}>
            Log out
          </FormButton>
        </FormSection>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="login-title">
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#d96800] dark:text-[#ff9d2f]">Welcome</p>
        <h1 id="login-title" className="mt-2 text-4xl font-black tracking-tight text-[#14213d] dark:text-[#f5f5f5]">
          Log in
        </h1>
        <p className="mt-3 leading-7 text-[#4f5d75] dark:text-[#bdbdbd]">Choose a username to create your account.</p>
        <p className="mt-3 leading-7 text-[#4f5d75] dark:text-[#bdbdbd]">As this is a simple app we use usernames instead of full logins. Please create a unique username.</p>
      </header>

      <FormSection>
        <form onSubmit={createUser}>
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
                <FormButton type="button" onClick={createDifferentUser}>
                  Create a new user
                </FormButton>
                <FormButton type="button" variant="primary" onClick={() => loginAsUser(existingUser)}>
                  Yes it's me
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
