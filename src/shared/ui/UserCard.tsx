import type { User } from "./data";

interface UserCardProps {
  user: User;
}

export const UserCard = ({ user }: UserCardProps) => {
  return (
    <div className="bg-zinc-900 text-zinc-100 p-4 rounded-lg mb-3 transition-transform duration-200 hover:-translate-y-1">
      {user.avatar && (
        <img
          src={user.avatar}
          alt={user.name}
          className="w-12 h-12 rounded-full object-cover mb-2"
        />
      )}
      <h2>{user.name}</h2>
      <p>Возраст: {user.age}</p>
      <p>Статус: {user.isActive ? "Active" : "Inactive"}</p>
      <p>Email: {user.email}</p>
    </div>
  );
};