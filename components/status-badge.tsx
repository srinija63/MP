import { ReviewStatus, TaskStatus } from "@prisma/client";
import { Badge } from "@/components/ui/badge";

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  if (status === TaskStatus.COMPLETED) return <Badge variant="success">Completed</Badge>;
  if (status === TaskStatus.IN_PROGRESS) return <Badge variant="info">In progress</Badge>;
  return <Badge variant="warning">Pending</Badge>;
}

export function ReviewStatusBadge({ status }: { status: ReviewStatus }) {
  if (status === ReviewStatus.APPROVED) return <Badge variant="success">Approved</Badge>;
  if (status === ReviewStatus.REJECTED) return <Badge variant="danger">Rejected</Badge>;
  if (status === ReviewStatus.PENDING_REVIEW) return <Badge variant="info">Pending review</Badge>;
  return <Badge variant="secondary">Not submitted</Badge>;
}
