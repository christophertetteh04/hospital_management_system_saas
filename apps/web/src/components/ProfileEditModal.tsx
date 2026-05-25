import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { patientApi } from "../lib/api/medical";
import type { Patient } from "../types/medical";
import { Field, PrimaryButton } from "./forms/FormPrimitives";
import Modal from "./Modal";

export default function ProfileEditModal({
  open,
  onClose,
  patient,
}: {
  open: boolean;
  onClose: () => void;
  patient: Patient;
}) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState(patient);

  useEffect(() => setForm(patient), [patient]);

  const mutation = useMutation({
    mutationFn: () => patientApi.updateMe(form),
    onSuccess: () => {
      toast.success("Profile updated");
      queryClient.invalidateQueries({ queryKey: ["patient"] });
      onClose();
    },
    onError: () => toast.error("Could not update profile"),
  });

  return (
    <Modal title="Edit Profile" open={open} onClose={onClose}>
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          mutation.mutate();
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First name" value={form.firstName || ""} onChange={(firstName) => setForm((prev) => ({ ...prev, firstName }))} />
          <Field label="Last name" value={form.lastName || ""} onChange={(lastName) => setForm((prev) => ({ ...prev, lastName }))} />
        </div>
        <Field label="Email" type="email" value={form.email || ""} onChange={(email) => setForm((prev) => ({ ...prev, email }))} />
        <Field label="Phone" value={form.phone || ""} onChange={(phone) => setForm((prev) => ({ ...prev, phone }))} />
        <Field label="Address" value={form.address || ""} onChange={(address) => setForm((prev) => ({ ...prev, address }))} />
        <Field label="Emergency contact" value={form.emergencyContact || ""} onChange={(emergencyContact) => setForm((prev) => ({ ...prev, emergencyContact }))} />
        <PrimaryButton disabled={mutation.isPending}>Save Changes</PrimaryButton>
      </form>
    </Modal>
  );
}
