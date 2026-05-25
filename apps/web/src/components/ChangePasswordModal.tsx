import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { authApi } from "../lib/api/medical";
import { Field, PrimaryButton } from "./forms/FormPrimitives";
import Modal from "./Modal";

export default function ChangePasswordModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [form, setForm] = useState({ oldPassword: "", newPassword: "" });

  const mutation = useMutation({
    mutationFn: () => authApi.changePassword(form),
    onSuccess: () => {
      toast.success("Password changed");
      setForm({ oldPassword: "", newPassword: "" });
      onClose();
    },
    onError: () => toast.error("Could not change password"),
  });

  return (
    <Modal title="Change Password" open={open} onClose={onClose}>
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          mutation.mutate();
        }}
      >
        <Field label="Old password" type="password" value={form.oldPassword} onChange={(oldPassword) => setForm((prev) => ({ ...prev, oldPassword }))} />
        <Field label="New password" type="password" value={form.newPassword} onChange={(newPassword) => setForm((prev) => ({ ...prev, newPassword }))} />
        <PrimaryButton disabled={mutation.isPending}>Update Password</PrimaryButton>
      </form>
    </Modal>
  );
}
