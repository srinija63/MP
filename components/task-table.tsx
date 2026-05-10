import type { Task, User } from "@prisma/client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ReviewStatusBadge, TaskStatusBadge } from "@/components/status-badge";
import { formatDate } from "@/lib/utils";

type TaskRow = Task & { assignedTo: Pick<User, "name" | "email"> };

export function TaskTable({ tasks }: { tasks: TaskRow[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-4">Task</th>
              <th className="px-5 py-4">Assignee</th>
              <th className="px-5 py-4">Deadline</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Review</th>
              <th className="px-5 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {tasks.map((task) => (
              <tr key={task.id} className="transition hover:bg-slate-50">
                <td className="px-5 py-4">
                  <p className="font-semibold">{task.title}</p>
                  <p className="line-clamp-1 text-xs text-muted-foreground">{task.description}</p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-medium">{task.assignedTo.name}</p>
                  <p className="text-xs text-muted-foreground">{task.assignedTo.email}</p>
                </td>
                <td className="px-5 py-4">{formatDate(task.deadline)}</td>
                <td className="px-5 py-4"><TaskStatusBadge status={task.status} /></td>
                <td className="px-5 py-4"><ReviewStatusBadge status={task.reviewStatus} /></td>
                <td className="px-5 py-4 text-right">
                  <Button asChild variant="outline" size="sm">
                    <Link href={"/dashboard/tasks/" + task.id}>Open</Link>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
