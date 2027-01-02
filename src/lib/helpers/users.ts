import type { Dispatch, SetStateAction, SubmitEvent } from "react";
import type { NavigateFunction } from "react-router-dom";
import { usersApi } from "@/lib/api";
import type { User } from "@/lib/types";
import { deleteCookie, setCookie } from "./cookies";
import { USERNAME_COOKIE_NAME } from "@/lib/context/app/useContext";

type Setter<T> = Dispatch<SetStateAction<T>>;

type LoginState = {
  setUser: Setter<User | null>;
  navigate: NavigateFunction;
};

export const loginAsUser = (user: User, { setUser, navigate }: LoginState) => {
  setUser(user);
  setCookie(USERNAME_COOKIE_NAME, user.username, { maxAge: 31536000, sameSite: "Lax" });
  navigate(-1);
};

type CreateUserState = LoginState & {
  username: string | null;
  setError: Setter<string>;
  setIsSubmitting: Setter<boolean>;
  setExistingUser: Setter<User | null>;
};

export const createUser = async (submitEvent: SubmitEvent<HTMLFormElement>, state: CreateUserState) => {
  const { username, setError, setIsSubmitting, setExistingUser } = state;
  submitEvent.preventDefault();
  setError("");
  setIsSubmitting(true);

  try {
    const result = await usersApi.createUser(username ?? "");
    console.log("🚀 ~ createUser ~ result:", result);
    if (result.created) loginAsUser(result.user, state);
    else setExistingUser(result.user);
  } catch (requestError: unknown) {
    setError(requestError instanceof Error ? requestError.message : "Could not create user.");
  } finally {
    setIsSubmitting(false);
  }
};

type LogoutState = {
  setUser: Setter<User | null>;
};

export const logout = ({ setUser }: LogoutState) => {
  setUser(null);
  deleteCookie(USERNAME_COOKIE_NAME);
};

export const createDifferentUser = (setExistingUser: Setter<User | null>, setUsername: Setter<string>, setError: Setter<string>) => {
  setExistingUser(null);
  setUsername("");
  setError("");
};
