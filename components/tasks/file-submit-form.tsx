"use client";

import { useState, useTransition } from "react";
import { submitFileAction } from "@/actions/task-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

async function uploadToCloudinary(file: File) {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
  if (!cloudName || !uploadPreset) {
    throw new Error("Cloudinary is not configured. Paste a Drive or delivery link instead.");
  }

  const data = new FormData();
  data.append("file", file);
  data.append("upload_preset", uploadPreset);

  const response = await fetch("https://api.cloudinary.com/v1_1/" + cloudName + "/auto/upload", {
    method: "POST",
    body: data
  });
  if (!response.ok) throw new Error("Upload failed.");
  const json = (await response.json()) as { secure_url: string };
  return json.secure_url;
}

export function FileSubmitForm({ taskId }: { taskId: string }) {
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const file = (form.elements.namedItem("file") as HTMLInputElement).files?.[0];

    startTransition(async () => {
      try {
        const fileUrl = file ? await uploadToCloudinary(file) : link;
        const data = new FormData();
        data.append("taskId", taskId);
        data.append("fileUrl", fileUrl);
        await submitFileAction(data);
        setLink("");
        form.reset();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to submit file.");
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="file">Upload completed file</Label>
        <Input id="file" name="file" type="file" />
        <p className="text-xs text-muted-foreground">Cloudinary upload is used when configured. Otherwise paste a Google Drive or delivery link below.</p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="fileUrl">Delivery link</Label>
        <Input id="fileUrl" value={link} onChange={(event) => setLink(event.target.value)} placeholder="https://drive.google.com/..." />
      </div>
      {error ? <p className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p> : null}
      <Button type="submit" disabled={isPending}>{isPending ? "Submitting..." : "Submit for review"}</Button>
    </form>
  );
}
