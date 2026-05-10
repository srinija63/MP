import { Role } from "@prisma/client";
import { createUserAction, deleteUserAction, updateUserAction } from "@/actions/user-actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export default async function UsersPage() {
  const currentUser = await requireUser([Role.ADMIN]);
  const users = await prisma.user.findMany({ orderBy: [{ role: "asc" }, { name: "asc" }] });

  return (
    <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
      <Card>
        <CardHeader>
          <CardTitle>Create user</CardTitle>
          <CardDescription>Admin-managed registration for internal employees.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={createUserAction} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Temporary password</Label>
              <Input id="password" name="password" type="password" minLength={8} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="role">Role</Label>
              <Select id="role" name="role" defaultValue={Role.USER}>
                <option value={Role.USER}>User / editor</option>
                <option value={Role.CONTROLLER}>Controller</option>
                <option value={Role.ADMIN}>Admin</option>
              </Select>
            </div>
            <Button type="submit">Create user</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Team directory</CardTitle>
          <CardDescription>Manage Damini, Emmanuel, and the editing team.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-2xl border">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-4">Name</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Role</th>
                  <th className="px-5 py-4">Created</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="px-5 py-4">
                      <form id={"update-user-" + user.id} action={updateUserAction}>
                        <input type="hidden" name="userId" value={user.id} />
                        <Input name="name" defaultValue={user.name} aria-label={"Name for " + user.name} />
                      </form>
                    </td>
                    <td className="px-5 py-4">
                      <Input form={"update-user-" + user.id} name="email" type="email" defaultValue={user.email} aria-label={"Email for " + user.name} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="grid gap-2">
                        <Badge variant={user.role === Role.ADMIN ? "default" : user.role === Role.CONTROLLER ? "info" : "secondary"}>{user.role.toLowerCase()}</Badge>
                        <Select
                          form={"update-user-" + user.id}
                          name="role"
                          defaultValue={user.role}
                          disabled={user.id === currentUser.id}
                          aria-label={"Role for " + user.name}
                        >
                          <option value={Role.USER}>User / editor</option>
                          <option value={Role.CONTROLLER}>Controller</option>
                          <option value={Role.ADMIN}>Admin</option>
                        </Select>
                        {user.id === currentUser.id ? <input form={"update-user-" + user.id} type="hidden" name="role" value={Role.ADMIN} /> : null}
                      </div>
                    </td>
                    <td className="px-5 py-4">{formatDate(user.createdAt)}</td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button form={"update-user-" + user.id} variant="secondary" size="sm" type="submit">Save</Button>
                        <form action={deleteUserAction}>
                          <input type="hidden" name="userId" value={user.id} />
                          <Button variant="outline" size="sm" type="submit" disabled={user.id === currentUser.id}>Delete</Button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
