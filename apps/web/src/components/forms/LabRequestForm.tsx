import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { z } from "zod";
import { doctorApi } from "../../lib/api/medical";
import type { Patient } from "../../types/medical";
import { Field, PrimaryButton, SelectField } from "./FormPrimitives";

const schema = z.object({
  patientId: z.string().min(1),
  testName: z.string().min(2),
  urgency: z.enum(["ROUTINE", "URGENT", "STAT"]),
  notes: z.string().optional(),
});

export default function LabRequestForm({
  patients,
  onDone,
}: {
  patients: Patient[];
  onDone: () => void;
}) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    patientId: patients[0]?.id || "",
    testName: "",
    urgency: "ROUTINE",
    notes: "",
  });

  const mutation = useMutation({
    mutationFn: () => doctorApi.createLabRequest(schema.parse(form)),
    onSuccess: () => {
      toast.success("Lab request created");
      queryClient.invalidateQueries({ queryKey: ["doctor"] });
      onDone();
    },
    onError: () => toast.error("Could not create lab request"),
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
      <Field label="Test name" value={form.testName} onChange={(testName) => setForm((prev) => ({ ...prev, testName }))} />
      <SelectField
        label="Urgency"
        value={form.urgency}
        onChange={(urgency) => setForm((prev) => ({ ...prev, urgency }))}
        options={["ROUTINE", "URGENT", "STAT"]}
      />
      <Field label="Notes" value={form.notes} onChange={(notes) => setForm((prev) => ({ ...prev, notes }))} />
      <PrimaryButton disabled={mutation.isPending}>Order Lab Test</PrimaryButton>
    </form>
  );
}
