import { addCommentAction } from "@/actions/task-actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function CommentForm({ taskId }: { taskId: string }) {
  return (
    <form action={addCommentAction} className="grid gap-3">
      <input type="hidden" name="taskId" value={taskId} />
      <Textarea name="message" placeholder="Add an update or review note" required />
      <Button type="submit" variant="secondary">Add comment</Button>
    </form>
  );
}
