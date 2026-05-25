import { User, Patient, MedicalRecord } from '@prisma/client';

export class PatientProfileDto {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth: Date;
  gender: string;
  bloodGroup?: string;
  address?: string;
  emergencyContact?: string;
  emergencyPhone?: string;
  mrn?: string;
  allergies?: Array<{ name: string; severity: string; reaction: string }>;
  conditions?: Array<{ name: string; icdCode: string; diagnosedDate: string }>;
  immunizations?: Array<{ name: string; date: string; nextDue?: string }>;

  static fromPatient(
    patient: Patient & { user: User; medicalRecords?: MedicalRecord[] },
  ): PatientProfileDto {
    const allergies = patient.allergies
      ? patient.allergies.split(',').map((a) => ({
          name: a.trim(),
          severity: 'moderate',
          reaction: '',
        }))
      : [];

    const conditions: Array<{
      name: string;
      icdCode: string;
      diagnosedDate: string;
    }> = [];
    if (patient.medicalHistory) {
      conditions.push({
        name: patient.medicalHistory.substring(0, 50),
        icdCode: '',
        diagnosedDate: patient.createdAt.toISOString().split('T')[0],
      });
    }

    return {
      id: patient.id,
      firstName: patient.user.firstName,
      lastName: patient.user.lastName,
      email: patient.user.email,
      phone: patient.user.phone || undefined,
      dateOfBirth: patient.dateOfBirth,
      gender: patient.gender,
      bloodGroup: patient.bloodGroup || undefined,
      address: patient.address || undefined,
      emergencyContact: patient.emergencyContact || undefined,
      emergencyPhone: patient.emergencyPhone || undefined,
      mrn: `MRN-${patient.id.slice(-6)}`,
      allergies,
      conditions,
      immunizations: [],
    };
  }
}
