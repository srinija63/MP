import { TaskStatus } from "@prisma/client";
import { updateTaskStatusAction } from "@/actions/task-actions";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";

export function TaskStatusForm({ taskId, status }: { taskId: string; status: TaskStatus }) {
  return (
    <form action={updateTaskStatusAction} className="flex flex-col gap-3 sm:flex-row">
      <input type="hidden" name="taskId" value={taskId} />
      <Select name="status" defaultValue={status}>
        <option value={TaskStatus.PENDING}>Pending</option>
        <option value={TaskStatus.IN_PROGRESS}>In progress</option>
        <option value={TaskStatus.COMPLETED}>Completed</option>
      </Select>
      <Button type="submit">Update status</Button>
    </form>
  );
}
