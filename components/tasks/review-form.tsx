import { reviewTaskAction } from "@/actions/task-actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function ReviewForm({ taskId }: { taskId: string }) {
  return (
    <form action={reviewTaskAction} className="grid gap-3">
      <input type="hidden" name="taskId" value={taskId} />
      <Textarea name="message" placeholder="Optional feedback for the editor" />
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button name="approved" value="APPROVED" type="submit">Approve</Button>
        <Button name="approved" value="REJECTED" type="submit" variant="destructive">Reject with changes</Button>
      </div>
    </form>
  );
}
