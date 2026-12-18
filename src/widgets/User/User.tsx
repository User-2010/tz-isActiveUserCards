import { useState } from "react";
import { users } from "../../shared/ui/data";
import { UserCard } from "../../shared/ui/UserCard";

export const User = () => {
  const [showOnlyActive, setShowOnlyActive] = useState<boolean>(false);

  const visibleUsers = showOnlyActive
    ? users.filter((user) => user.isActive)
    : users;

  const handleShowOnlyActive = () => {
    setShowOnlyActive((prev) => !prev);
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Пользователи</h1>
          <p className="text-sm opacity-75">
            Показано: {visibleUsers.length} из {users.length}
          </p>
        </div>

        <button
          type="button"
          onClick={handleShowOnlyActive}
          className="cursor-pointer rounded-lg bg-zinc-900 px-4 py-2 text-sm text-zinc-100 transition hover:bg-zinc-800"
        >
          {showOnlyActive ? "Показать всех" : "Показать только активных"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </section>
  );
};