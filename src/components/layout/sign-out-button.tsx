import { LogOut } from "lucide-react";
import { signOutUserAction } from "@/actions/auth/sign-out-user.action";
import { Button } from "@/components/ui/button";

export function SignOutButton() {
  return (
    <form action={signOutUserAction}>
      <Button type="submit" variant="outline" size="sm" className="w-full justify-start">
        <LogOut className="size-4" strokeWidth={1.75} aria-hidden="true" />
        Sign out
      </Button>
    </form>
  );
}
