import type { User } from "@/lib/types";
import { FormButton, FormLabel, FormSelect } from "../formElements";

type UserCardProps = {
  user: User;
  isUpdating: boolean;
  isDeleting: boolean;
  onAdminStatusChange: (isAdmin: boolean) => void;
  onDelete: () => void;
};

const UserCard = ({ user, isUpdating, isDeleting, onAdminStatusChange, onDelete }: UserCardProps) => (
  <li className={`flex flex-col gap-4 rounded-xl border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between ${user.isAdmin ? "border-brand bg-brand-soft/70 dark:border-brand dark:bg-brand-soft/70" : "border-line dark:border-line"}`}>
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
          disabled={isUpdating || isDeleting}
          onChange={(changeEvent) => onAdminStatusChange(changeEvent.target.value === "true")}
        >
          <option value="false">Not admin</option>
          <option value="true">Admin</option>
        </FormSelect>
      </FormLabel>
      <FormButton type="button" disabled={isDeleting || isUpdating} onClick={onDelete} className="text-danger hover:bg-danger-surface dark:text-danger dark:hover:bg-danger-surface/40">
        {isDeleting ? "Deleting…" : "Delete user"}
      </FormButton>
    </div>
  </li>
);

export default UserCard;
