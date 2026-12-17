"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  changeAdminEmail,
  changeAdminPassword,
} from "@/app/(admin)/admin/actions";

export function AccountCredentialsForm({
  currentEmail,
}: {
  currentEmail: string;
}) {
  const router = useRouter();

  const [newEmail, setNewEmail] = React.useState(currentEmail);
  const [emailPassword, setEmailPassword] = React.useState("");
  const [savingEmail, setSavingEmail] = React.useState(false);
  const [emailErrors, setEmailErrors] = React.useState<Record<string, string>>(
    {},
  );

  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [savingPassword, setSavingPassword] = React.useState(false);
  const [passwordErrors, setPasswordErrors] = React.useState<
    Record<string, string>
  >({});

  async function handleEmailSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavingEmail(true);
    setEmailErrors({});

    const res = await changeAdminEmail({
      newEmail,
      currentPassword: emailPassword,
    });
    setSavingEmail(false);

    if (!res.ok) {
      if (res.fieldErrors) setEmailErrors(res.fieldErrors);
      toast.error(res.message);
      return;
    }

    setEmailPassword("");
    toast.success("Email updated.");
    router.refresh();
  }

  async function handlePasswordSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavingPassword(true);
    setPasswordErrors({});

    const res = await changeAdminPassword({
      currentPassword,
      newPassword,
    });
    setSavingPassword(false);

    if (!res.ok) {
      if (res.fieldErrors) setPasswordErrors(res.fieldErrors);
      toast.error(res.message);
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    toast.success("Password updated.");
  }

  return (
    <div className="mt-6 flex max-w-[560px] flex-col gap-6">
      <Reveal delay={0.12} mount>
        <section className="rounded-[var(--radius-card)] bg-surface p-6">
          <h2 className="t-h3 text-text-primary">Change email</h2>
          <p className="t-body-sm mt-2 text-text-secondary">
            Update the email used to sign in to the admin dashboard.
          </p>

          <form onSubmit={handleEmailSubmit} className="mt-5 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="admin-new-email">New email</Label>
              <Input
                id="admin-new-email"
                type="email"
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
              />
              {emailErrors.newEmail ? (
                <p className="t-body-sm text-danger">{emailErrors.newEmail}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="admin-email-password">Current password</Label>
              <Input
                id="admin-email-password"
                type="password"
                autoComplete="current-password"
                required
                value={emailPassword}
                onChange={(e) => setEmailPassword(e.target.value)}
              />
              {emailErrors.currentPassword ? (
                <p className="t-body-sm text-danger">
                  {emailErrors.currentPassword}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={savingEmail}
              className="w-full sm:w-auto sm:self-start"
            >
              {savingEmail ? "Updating..." : "Update email"}
            </Button>
          </form>
        </section>
      </Reveal>

      <Reveal delay={0.18} mount>
        <section className="rounded-[var(--radius-card)] bg-surface p-6">
          <h2 className="t-h3 text-text-primary">Change password</h2>
          <p className="t-body-sm mt-2 text-text-secondary">
            Choose a password of at least 8 characters.
          </p>

          <form
            onSubmit={handlePasswordSubmit}
            className="mt-5 flex flex-col gap-4"
          >
            <div className="flex flex-col gap-2">
              <Label htmlFor="admin-current-password">Current password</Label>
              <Input
                id="admin-current-password"
                type="password"
                autoComplete="current-password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
              {passwordErrors.currentPassword ? (
                <p className="t-body-sm text-danger">
                  {passwordErrors.currentPassword}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="admin-new-password">New password</Label>
              <Input
                id="admin-new-password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              {passwordErrors.newPassword ? (
                <p className="t-body-sm text-danger">
                  {passwordErrors.newPassword}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={savingPassword}
              className="w-full sm:w-auto sm:self-start"
            >
              {savingPassword ? "Updating..." : "Update password"}
            </Button>
          </form>
        </section>
      </Reveal>
    </div>
  );
}
