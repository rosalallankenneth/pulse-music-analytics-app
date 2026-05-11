interface Props {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

export function UserCard({
  user,
}: Props) {
  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex items-center gap-4">
        <img
          src={user?.image || ""}
          alt={user?.name || ""}
          className="w-16 h-16 rounded-full object-cover"
        />

        <div>
          <h2 className="font-bold text-lg">
            {user?.name}
          </h2>

          <p className="text-sm text-zinc-400">
            {user?.email}
          </p>
        </div>
      </div>
    </div>
  );
}