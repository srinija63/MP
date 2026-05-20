import type { Task, User } from "@prisma/client";
import { createTaskAction, updateTaskAction } from "@/actions/task-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export function TaskForm({
  users,
  task,
  defaultDeadline
}: {
  users: Pick<User, "id" | "name" | "email">[];
  task?: Task;
  defaultDeadline?: string;
}) {
  const action = task ? updateTaskAction : createTaskAction;
  const deadline = task
    ? new Date(task.deadline).toISOString().slice(0, 16)
    : defaultDeadline ?? "";

  return (
    <form action={action} className="grid gap-5">
      {task ? <input type="hidden" name="taskId" value={task.id} /> : null}
      <div className="grid gap-2">
        <Label htmlFor="title">Task title</Label>
        <Input id="title" name="title" defaultValue={task?.title} required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" defaultValue={task?.description} required />
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="deadline">Deadline</Label>
          <Input id="deadline" name="deadline" type="datetime-local" defaultValue={deadline} required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="assignedToId">Assign to</Label>
          <Select id="assignedToId" name="assignedToId" defaultValue={task?.assignedToId} required>
            <option value="">Select editor</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} · {user.email}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <Button type="submit">{task ? "Save changes" : "Create task"}</Button>
    </form>
  );
}
