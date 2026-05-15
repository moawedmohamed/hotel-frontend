import { useMemo } from "react";
import { UserRound } from "lucide-react";
import AdminLayout from "../components/AdminLayout";
import { SectionHeader } from "../../../features/admin/components/SectionHeader";
import { useAdminUsers } from "../../../features/admin/hooks/useAdminUsers";
import { useDeleteUser } from "../../../features/admin/hooks/useDeleteUser";
import { formatDate } from "../../../features/dashboard/utils/formatters";

export const AdminUsersPage = () => {
  const { data, isLoading, isError } = useAdminUsers();
  const { mutateAsync: deleteUser, isPending: isDeleting } = useDeleteUser();

  const users = useMemo(() => data ?? [], [data]);

  const handleDeleteUser = async (userId: number) => {
    const confirmed = window.confirm(
      "Delete this user? This action cannot be undone.",
    );
    if (!confirmed) return;
    await deleteUser(userId);
  };

  return (
    <AdminLayout>
      <div className="space-y-8 rounded-3xl bg-[#f8f3ec] px-4 pb-10 pt-6 sm:px-6">
        <SectionHeader
          eyebrow="Users"
          title="User Accounts"
          subtitle="Manage registered user accounts and access roles."
          actions={
            <div className="flex items-center gap-2 rounded-full border border-[#eadfd2] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#5a4a3b]">
              <UserRound className="h-4 w-4 text-[#b28a5b]" />
              {users.length} total users
            </div>
          }
        />

        <div className="rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
          {isLoading ? (
            <p className="text-sm text-[#6c6358]">Loading users...</p>
          ) : isError ? (
            <p className="text-sm text-[#9b4a3b]">Unable to load users.</p>
          ) : users.length === 0 ? (
            <p className="text-sm text-[#6c6358]">No users found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm text-[#3f3b36]">
                <thead className="text-[11px] uppercase tracking-[0.3em] text-[#7b6c5c]">
                  <tr className="border-b border-[#eadfd2]">
                    <th className="py-3 pr-4">User</th>
                    <th className="py-3 pr-4">Email</th>
                    <th className="py-3 pr-4">Role</th>
                    <th className="py-3 pr-4">Joined</th>
                    <th className="py-3 pr-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-[#f0e8dc] last:border-b-0"
                    >
                      <td className="py-4 pr-4 font-medium">
                        {user.username || "Unnamed"}
                      </td>
                      <td className="py-4 pr-4">{user.email}</td>
                      <td className="py-4 pr-4 text-xs uppercase tracking-[0.2em] text-[#7b6c5c]">
                        {user.userType}
                      </td>
                      <td className="py-4 pr-4 text-xs text-[#7b6c5c]">
                        {formatDate(user.createdAt)}
                      </td>
                      <td className="py-4 pr-4">
                        <button
                          type="button"
                          onClick={() => handleDeleteUser(user.id)}
                          disabled={isDeleting}
                          className="rounded-full border border-[#efc1c1] bg-[#f7d7d7] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b3d3d] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};
