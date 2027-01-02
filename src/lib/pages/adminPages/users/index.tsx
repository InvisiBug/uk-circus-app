import { useEffect, useState, type SubmitEvent } from "react";
import { usersApi } from "@/lib/api";
import type { User } from "@/lib/types";
import { FormButton, FormCheckbox, FormInput, FormLabel, FormMessage, FormSection, FormSelect } from "@/lib/components";
import { useAppContext } from "@/lib/context";

const AdminUsersPage = () => {
  const { user: currentUser, setUser, username, setUsername, setIsAdmin, setIsLoggedIn } = useAppContext();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);
  const [deletingUserId, setDeletingUserId] = useState<string | null>(null);
  const [newUsername, setNewUsername] = useState("");
  const [newUserIsAdmin, setNewUserIsAdmin] = useState(false);
  const [isCreatingUser, setIsCreatingUser] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let isCurrent = true;

    usersApi
      .getUsers()
      .then((results) => {
        if (isCurrent) setUsers(results);
      })
      .catch((loadError: unknown) => {
        if (isCurrent) setError(loadError instanceof Error ? loadError.message : "Could not load users.");
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const createUser = async (submitEvent: SubmitEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    const requestedUsername = newUsername.trim();
    if (!requestedUsername) return;

    setIsCreatingUser(true);
    setError("");
    setNotice("");

    try {
      const result = await usersApi.createUser(requestedUsername);
      if (!result.created) {
        setNotice(`A user named ${result.user.username} already exists; no changes were made.`);
        return;
      }

      setUsers((current) => [...current, result.user].sort((a, b) => a.username.localeCompare(b.username)));
      let createdUser = result.user;

      if (newUserIsAdmin) {
        createdUser = await usersApi.setAdminStatus(createdUser._id, true);
        setUsers((current) => current.map((user) => (user._id === createdUser._id ? createdUser : user)));
      }

      setNewUsername("");
      setNewUserIsAdmin(false);
      setNotice(`${createdUser.username} was created${createdUser.isAdmin ? " as an admin" : ""}.`);
    } catch (createError: unknown) {
      setError(createError instanceof Error ? createError.message : "Could not create user.");
    } finally {
      setIsCreatingUser(false);
    }
  };

  const changeAdminStatus = async (user: User, isAdmin: boolean) => {
    setUpdatingUserId(user._id);
    setError("");
    setNotice("");

    try {
      const updatedUser = await usersApi.setAdminStatus(user._id, isAdmin);
      setUsers((current) => current.map((item) => (item._id === updatedUser._id ? updatedUser : item)));

      if (updatedUser._id === currentUser?._id) {
        setUser(updatedUser);
        setIsAdmin(updatedUser.isAdmin);
      }

      setNotice(`${updatedUser.username} is ${updatedUser.isAdmin ? "now an admin" : "no longer an admin"}.`);
    } catch (updateError: unknown) {
      setError(updateError instanceof Error ? updateError.message : "Could not update admin status.");
    } finally {
      setUpdatingUserId(null);
    }
  };

  const deleteUser = async (user: User) => {
    if (!window.confirm(`Delete user “${user.username}”? This cannot be undone.`)) return;

    setDeletingUserId(user._id);
    setError("");
    setNotice("");

    try {
      await usersApi.deleteUser(user._id);
      setUsers((current) => current.filter((item) => item._id !== user._id));
      if (user.username === username) {
        setUser(null);
        setUsername(null);
        setIsAdmin(false);
        setIsLoggedIn(false);
      }
      setNotice(`${user.username} was deleted.`);
    } catch (deleteError: unknown) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete user.");
    } finally {
      setDeletingUserId(null);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="users-admin-title">
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand dark:text-brand">User management</p>
        <h1 id="users-admin-title" className="mt-2 text-4xl font-black tracking-tight text-ink dark:text-ink">
          User admin
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-body dark:text-body">View registered users and change their admin access.</p>
      </header>

      {error && (
        <FormMessage kind="error" className="mb-5">
          {error}
        </FormMessage>
      )}
      {notice && (
        <FormMessage kind="notice" className="mb-5">
          {notice}
        </FormMessage>
      )}

      <FormSection aria-labelledby="create-user-title" className="mb-6">
        <h2 id="create-user-title" className="text-xl font-extrabold text-ink dark:text-ink">
          Create user
        </h2>
        <form className="mt-4 space-y-4" onSubmit={createUser}>
          <FormLabel htmlFor="new-username">
            Username
            <FormInput id="new-username" name="username" autoComplete="off" maxLength={64} required value={newUsername} onChange={(changeEvent) => setNewUsername(changeEvent.target.value)} />
          </FormLabel>
          <label className="flex items-center gap-3 text-sm font-bold text-ink dark:text-ink">
            <FormCheckbox checked={newUserIsAdmin} onChange={(changeEvent) => setNewUserIsAdmin(changeEvent.target.checked)} />
            Make this user an admin
          </label>
          <FormButton type="submit" variant="primary" disabled={isCreatingUser}>
            {isCreatingUser ? "Creating…" : "Create user"}
          </FormButton>
        </form>
      </FormSection>

      <FormSection aria-labelledby="users-list-title">
        <h2 id="users-list-title" className="text-xl font-extrabold text-ink dark:text-ink">
          Users
        </h2>
        {isLoading && <p className="mt-4 text-sm text-subtle dark:text-subtle">Loading users…</p>}
        {!isLoading && users.length === 0 && !error && <p className="mt-4 text-sm text-subtle dark:text-subtle">No users have been created yet.</p>}

        <ul className="mt-4 space-y-3">
          {users.map((user) => (
            <li
              key={user._id}
              className={`flex flex-col gap-4 rounded-xl border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between ${user.isAdmin ? "border-brand bg-brand-soft/70 dark:border-brand dark:bg-brand-soft/70" : "border-line dark:border-line"}`}
            >
              <div className="min-w-0">
                <p className="wrap-break-word font-extrabold text-ink dark:text-ink">{user.username}</p>
                <p className="mt-1 text-sm text-subtle dark:text-subtle">
                  {Object.values(user.favouriteWorkshopIds).reduce((total, workshopIds) => total + workshopIds.length, 0)} favourite workshops
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <FormLabel className="sm:w-48">
                  Admin status
                  <FormSelect
                    aria-label={`Admin status for ${user.username}`}
                    value={String(user.isAdmin)}
                    disabled={updatingUserId === user._id || deletingUserId === user._id}
                    onChange={(changeEvent) => void changeAdminStatus(user, changeEvent.target.value === "true")}
                  >
                    <option value="false">Not admin</option>
                    <option value="true">Admin</option>
                  </FormSelect>
                </FormLabel>
                <FormButton type="button" disabled={deletingUserId === user._id || updatingUserId === user._id} onClick={() => void deleteUser(user)} className="text-danger hover:bg-danger-surface dark:text-danger dark:hover:bg-danger-surface/40">
                  {deletingUserId === user._id ? "Deleting…" : "Delete user"}
                </FormButton>
              </div>
            </li>
          ))}
        </ul>
      </FormSection>
    </section>
  );
};

export default AdminUsersPage;
