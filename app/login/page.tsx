import { Camera } from "lucide-react";
import { loginAction } from "@/actions/auth-actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function LoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");
  const params = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-soft">
            <Camera className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-black tracking-tight">Photography Agency Ops</h1>
          <p className="mt-2 text-sm text-muted-foreground">Secure internal workspace for tasks, deadlines, reviews, and delivery files.</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Sign in</CardTitle>
            <CardDescription>Use your agency account credentials.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={loginAction} className="grid gap-4">
              {params.error ? <p className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{params.error}</p> : null}
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" defaultValue="damini@agency.local" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" defaultValue="password123" required />
              </div>
              <Button type="submit" className="w-full">Login</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
