"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PatientsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const patient_profile_dto_1 = require("./dto/patient-profile.dto");
const bcrypt = __importStar(require("bcryptjs"));
const client_1 = require("@prisma/client");
let PatientsService = class PatientsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(search) {
        const where = {};
        if (search) {
            where.user = {
                OR: [
                    { firstName: { contains: search, mode: 'insensitive' } },
                    { lastName: { contains: search, mode: 'insensitive' } },
                    { email: { contains: search, mode: 'insensitive' } },
                ],
            };
        }
        return this.prisma.patient.findMany({
            where,
            include: {
                user: {
                    select: {
                        id: true,
                        email: true,
                        firstName: true,
                        lastName: true,
                        phone: true,
                        isActive: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const patient = await this.prisma.patient.findUnique({
            where: { id },
            include: {
                user: true,
                appointments: {
                    include: { doctor: { include: { user: true } } },
                    orderBy: { scheduledDateTime: 'desc' },
                    take: 10,
                },
                prescriptions: {
                    include: { doctor: { include: { user: true } } },
                    orderBy: { prescribedAt: 'desc' },
                    take: 5,
                },
                bills: { orderBy: { createdAt: 'desc' }, take: 5 },
                medicalRecords: { orderBy: { date: 'desc' } },
            },
        });
        if (!patient)
            throw new common_1.NotFoundException('Patient not found');
        return patient;
    }
    async create(dto) {
        const hashedPassword = await bcrypt.hash(dto.password, 10);
        const user = await this.prisma.user.create({
            data: {
                email: dto.email,
                password: hashedPassword,
                firstName: dto.firstName,
                lastName: dto.lastName,
                phone: dto.phone,
                role: client_1.Role.PATIENT,
            },
        });
        return this.prisma.patient.create({
            data: {
                userId: user.id,
                dateOfBirth: new Date(dto.dateOfBirth),
                gender: dto.gender,
                bloodGroup: dto.bloodGroup,
                emergencyContact: dto.emergencyContact,
                emergencyPhone: dto.emergencyPhone,
                address: dto.address,
                medicalHistory: dto.medicalHistory,
                allergies: dto.allergies,
            },
            include: { user: true },
        });
    }
    async update(id, dto) {
        const patient = await this.prisma.patient.findUnique({
            where: { id },
            include: { user: true },
        });
        if (!patient)
            throw new common_1.NotFoundException('Patient not found');
        const updatedPatient = await this.prisma.patient.update({
            where: { id },
            data: {
                dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : undefined,
                gender: dto.gender,
                bloodGroup: dto.bloodGroup,
                emergencyContact: dto.emergencyContact,
                emergencyPhone: dto.emergencyPhone,
                address: dto.address,
                medicalHistory: dto.medicalHistory,
                allergies: dto.allergies,
            },
            include: { user: true },
        });
        if (dto.firstName || dto.lastName || dto.phone) {
            await this.prisma.user.update({
                where: { id: patient.userId },
                data: {
                    firstName: dto.firstName,
                    lastName: dto.lastName,
                    phone: dto.phone,
                },
            });
        }
        return updatedPatient;
    }
    async delete(id) {
        const patient = await this.prisma.patient.findUnique({ where: { id } });
        if (!patient)
            throw new common_1.NotFoundException('Patient not found');
        await this.prisma.user.update({
            where: { id: patient.userId },
            data: { isActive: false },
        });
        return { message: 'Patient deactivated successfully' };
    }
    async getMedicalHistory(id) {
        const patient = await this.prisma.patient.findUnique({
            where: { id },
            include: {
                medicalRecords: { orderBy: { date: 'desc' } },
                appointments: {
                    select: {
                        diagnosis: true,
                        symptoms: true,
                        scheduledDateTime: true,
                        doctor: { include: { user: true } },
                    },
                    where: { diagnosis: { not: null } },
                    orderBy: { scheduledDateTime: 'desc' },
                },
                prescriptions: {
                    include: { doctor: { include: { user: true } } },
                    orderBy: { prescribedAt: 'desc' },
                },
                labReports: {
                    where: { status: 'COMPLETED' },
                    orderBy: { createdAt: 'desc' },
                },
            },
        });
        if (!patient)
            throw new common_1.NotFoundException('Patient not found');
        return {
            medicalRecords: patient.medicalRecords,
            consultations: patient.appointments,
            prescriptions: patient.prescriptions,
            labReports: patient.labReports,
        };
    }
    async findMe(userId) {
        const patient = await this.prisma.patient.findUnique({
            where: { userId },
            include: { user: true, medicalRecords: true },
        });
        if (!patient)
            throw new common_1.NotFoundException('Patient profile not found');
        return patient_profile_dto_1.PatientProfileDto.fromPatient(patient);
    }
    async findByDoctor(doctorId) {
        const appointments = await this.prisma.appointment.findMany({
            where: { doctorId },
            include: { patient: { include: { user: true } } },
            distinct: ['patientId'],
        });
        return appointments.map((a) => ({
            id: a.patient.id,
            name: `${a.patient.user.firstName} ${a.patient.user.lastName}`,
            mrn: `MRN-${a.patient.id.slice(-6)}`,
            age: new Date().getFullYear() - a.patient.dateOfBirth.getFullYear(),
            gender: a.patient.gender,
            dob: a.patient.dateOfBirth.toISOString().split('T')[0],
            priority: 'routine',
            status: a.patient.user.isActive ? 'stable' : 'inactive',
            lastVisit: a.scheduledDateTime.toISOString().split('T')[0],
            nextAppt: '',
            conditions: a.patient.medicalHistory ? [a.patient.medicalHistory] : [],
            allergies: a.patient.allergies ? a.patient.allergies.split(',') : [],
        }));
    }
    async getPatientVisits(patientId) {
        const appointments = await this.prisma.appointment.findMany({
            where: { patientId, status: 'COMPLETED' },
            include: { doctor: { include: { user: true } } },
            orderBy: { scheduledDateTime: 'desc' },
        });
        return appointments.map((a) => ({
            id: a.id,
            date: a.scheduledDateTime.toISOString().split('T')[0],
            type: 'Consultation',
            provider: `Dr. ${a.doctor.user.firstName} ${a.doctor.user.lastName}`,
            summary: a.notes || a.diagnosis || 'No summary provided',
            diagnosis: a.diagnosis || '',
        }));
    }
    async getPatientLabs(patientId) {
        return this.prisma.labReport.findMany({
            where: { patientId },
            include: { doctor: { include: { user: true } } },
            orderBy: { createdAt: 'desc' },
        });
    }
    async getPatientMedications(patientId) {
        return this.prisma.prescription.findMany({
            where: { patientId },
            include: { doctor: { include: { user: true } } },
            orderBy: { prescribedAt: 'desc' },
        });
    }
    async getPatientNotes(patientId) {
        return this.prisma.clinicalNote.findMany({
            where: { patientId },
            include: { author: { select: { firstName: true, lastName: true } } },
            orderBy: { createdAt: 'desc' },
        });
    }
};
exports.PatientsService = PatientsService;
exports.PatientsService = PatientsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PatientsService);
//# sourceMappingURL=patients.service.js.map