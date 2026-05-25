import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { z } from "zod";
import { doctorApi } from "../../lib/api/medical";
import type { Patient } from "../../types/medical";
import { Field, PrimaryButton, SelectField } from "./FormPrimitives";

const schema = z.object({
  patientId: z.string().min(1),
  medication: z.string().min(2),
  dosage: z.string().min(2),
  duration: z.string().min(2),
  instructions: z.string().min(3),
  refillsLeft: z.coerce.number().min(0),
});

export default function PrescriptionForm({
  patients,
  onDone,
}: {
  patients: Patient[];
  onDone: () => void;
}) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    patientId: patients[0]?.id || "",
    medication: "",
    dosage: "",
    duration: "",
    instructions: "",
    refillsLeft: "0",
  });

  const mutation = useMutation({
    mutationFn: () =>
      doctorApi.createPrescription({
        ...schema.parse(form),
        datePrescribed: new Date().toISOString(),
      }),
    onSuccess: () => {
      toast.success("Prescription created");
      queryClient.invalidateQueries({ queryKey: ["doctor"] });
      onDone();
    },
    onError: () => toast.error("Could not create prescription"),
  });

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        mutation.mutate();
      }}
    >
      <SelectField
        label="Patient"
        value={form.patientId}
        onChange={(patientId) => setForm((prev) => ({ ...prev, patientId }))}
        options={patients.map((patient) => patient.id)}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Medication" value={form.medication} onChange={(medication) => setForm((prev) => ({ ...prev, medication }))} />
        <Field label="Dosage" value={form.dosage} onChange={(dosage) => setForm((prev) => ({ ...prev, dosage }))} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Duration" value={form.duration} onChange={(duration) => setForm((prev) => ({ ...prev, duration }))} />
        <Field label="Refills" type="number" value={form.refillsLeft} onChange={(refillsLeft) => setForm((prev) => ({ ...prev, refillsLeft }))} />
      </div>
      <Field label="Instructions" value={form.instructions} onChange={(instructions) => setForm((prev) => ({ ...prev, instructions }))} />
      <PrimaryButton disabled={mutation.isPending}>Write Prescription</PrimaryButton>
    </form>
  );
}
