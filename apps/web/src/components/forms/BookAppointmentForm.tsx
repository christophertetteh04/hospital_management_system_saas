import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { z } from "zod";
import { patientApi } from "../../lib/api/medical";
import { Field, PrimaryButton, SelectField } from "./FormPrimitives";

const schema = z.object({
  department: z.string().min(2),
  doctorId: z.string().min(2),
  date: z.string().min(1),
  time: z.string().min(1),
  reason: z.string().min(3),
});

export default function BookAppointmentForm({ onDone }: { onDone: () => void }) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    department: "Cardiology",
    doctorId: "doctor-1",
    date: "",
    time: "",
    reason: "",
  });

  const mutation = useMutation({
    mutationFn: () => {
      const parsed = schema.parse(form);
      return patientApi.createAppointment({
        ...parsed,
        scheduledDateTime: new Date(`${parsed.date}T${parsed.time}`).toISOString(),
        type: "Consultation",
        status: "SCHEDULED",
      });
    },
    onSuccess: () => {
      toast.success("Appointment booked");
      queryClient.invalidateQueries({ queryKey: ["patient"] });
      onDone();
    },
    onError: () => toast.error("Could not book appointment"),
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
        label="Department"
        value={form.department}
        onChange={(department) => setForm((prev) => ({ ...prev, department }))}
        options={["Cardiology", "Diagnostics", "Neurology", "Primary Care"]}
      />
      <SelectField
        label="Doctor"
        value={form.doctorId}
        onChange={(doctorId) => setForm((prev) => ({ ...prev, doctorId }))}
        options={["doctor-1", "doctor-2"]}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Date" type="date" value={form.date} onChange={(date) => setForm((prev) => ({ ...prev, date }))} />
        <Field label="Time" type="time" value={form.time} onChange={(time) => setForm((prev) => ({ ...prev, time }))} />
      </div>
      <Field label="Reason" value={form.reason} onChange={(reason) => setForm((prev) => ({ ...prev, reason }))} placeholder="Brief reason for visit" />
      <PrimaryButton disabled={mutation.isPending}>Book New Appointment</PrimaryButton>
    </form>
  );
}
