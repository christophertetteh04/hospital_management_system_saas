"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PatientProfileDto = void 0;
class PatientProfileDto {
    id;
    firstName;
    lastName;
    email;
    phone;
    dateOfBirth;
    gender;
    bloodGroup;
    address;
    emergencyContact;
    emergencyPhone;
    mrn;
    allergies;
    conditions;
    immunizations;
    static fromPatient(patient) {
        const allergies = patient.allergies
            ? patient.allergies.split(',').map((a) => ({
                name: a.trim(),
                severity: 'moderate',
                reaction: '',
            }))
            : [];
        const conditions = [];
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
exports.PatientProfileDto = PatientProfileDto;
//# sourceMappingURL=patient-profile.dto.js.map