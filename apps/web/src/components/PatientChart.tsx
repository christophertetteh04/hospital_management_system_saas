import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { doctorApi } from "../lib/api/medical";
import type { Appointment, LabReport, Patient, Prescription } from "../types/medical";
import { Field, PrimaryButton } from "./forms/FormPrimitives";

export default function PatientChart({
  patient,
  appointments,
  prescriptions,
  labReports,
}: {
  patient: Patient;
  appointments: Appointment[];
  prescriptions: Prescription[];
  labReports: LabReport[];
}) {
  const queryClient = useQueryClient();
  const [note, setNote] = useState("");

  const mutation = useMutation({
    mutationFn: () => doctorApi.createClinicalNote({ patientId: patient.id, note }),
    onSuccess: () => {
      toast.success("Clinical note added");
      setNote("");
      queryClient.invalidateQueries({ queryKey: ["doctor"] });
    },
    onError: () => toast.error("Could not add note"),
  });

  return (
    <section className="grid gap-4">
      <div className="rounded-[2rem] border border-white/80 bg-white/72 p-5 shadow-lg shadow-slate-200/50 backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30">
        <h3 className="text-2xl font-black">
          {patient.firstName} {patient.lastName}
        </h3>
        <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-300">
          {patient.mrn || patient.id} · {patient.email} · {patient.phone || "No phone"}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ChartList title="Past appointments" items={appointments.map((item) => `${item.type} - ${item.status}`)} />
        <ChartList title="Medications" items={prescriptions.map((item) => `${item.medication} ${item.dosage}`)} />
        <ChartList title="Lab results" items={labReports.map((item) => `${item.testName} - ${item.status}`)} />
      </div>

      <form
        className="rounded-[2rem] border border-white/80 bg-white/72 p-5 shadow-lg shadow-slate-200/50 backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30"
        onSubmit={(event) => {
          event.preventDefault();
          mutation.mutate();
        }}
      >
        <Field label="Clinical note" value={note} onChange={setNote} placeholder="Assessment, plan, follow-up..." />
        <div className="mt-4">
          <PrimaryButton disabled={mutation.isPending}>Add Clinical Note</PrimaryButton>
        </div>
      </form>
    </section>
  );
}

function ChartList({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="rounded-[2rem] border border-white/80 bg-white/72 p-5 shadow-lg shadow-slate-200/50 backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30">
      <h4 className="font-black text-slate-950 dark:text-white">{title}</h4>
      <div className="mt-4 grid gap-2">
        {items.length ? (
          items.map((item) => (
            <p key={item} className="rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-slate-500 dark:bg-white/10 dark:text-slate-300">
              {item}
            </p>
          ))
        ) : (
          <p className="text-sm font-semibold text-slate-400">No records yet</p>
        )}
      </div>
    </article>
  );
}
