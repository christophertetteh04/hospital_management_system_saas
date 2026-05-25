"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const events_gateway_1 = require("../../events/events.gateway");
let AppointmentsService = class AppointmentsService {
    prisma;
    eventsGateway;
    constructor(prisma, eventsGateway) {
        this.prisma = prisma;
        this.eventsGateway = eventsGateway;
    }
    async findAll(filters) {
        const where = {};
        if (filters?.patientId)
            where.patientId = filters.patientId;
        if (filters?.doctorId)
            where.doctorId = filters.doctorId;
        if (filters?.status)
            where.status = filters.status;
        return this.prisma.appointment.findMany({
            where,
            include: {
                patient: { include: { user: true } },
                doctor: { include: { user: true } },
            },
            orderBy: { scheduledDateTime: 'asc' },
        });
    }
    async findOne(id) {
        const appointment = await this.prisma.appointment.findUnique({
            where: { id },
            include: {
                patient: { include: { user: true } },
                doctor: { include: { user: true } },
            },
        });
        if (!appointment)
            throw new common_1.NotFoundException('Appointment not found');
        return appointment;
    }
    async create(dto) {
        const appointment = await this.prisma.appointment.create({
            data: {
                patientId: dto.patientId,
                doctorId: dto.doctorId,
                scheduledDateTime: new Date(dto.scheduledDateTime),
                symptoms: dto.symptoms,
            },
            include: {
                patient: { include: { user: true } },
                doctor: { include: { user: true } },
            },
        });
        this.eventsGateway.sendToUser(appointment.patient.userId, 'appointment-created', appointment);
        this.eventsGateway.sendToUser(appointment.doctor.userId, 'appointment-created', appointment);
        return appointment;
    }
    async update(id, dto) {
        return this.prisma.appointment.update({
            where: { id },
            data: {
                scheduledDateTime: dto.scheduledDateTime
                    ? new Date(dto.scheduledDateTime)
                    : undefined,
                status: dto.status,
                diagnosis: dto.diagnosis,
                notes: dto.notes,
            },
            include: {
                patient: { include: { user: true } },
                doctor: { include: { user: true } },
            },
        });
    }
};
exports.AppointmentsService = AppointmentsService;
exports.AppointmentsService = AppointmentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        events_gateway_1.EventsGateway])
], AppointmentsService);
//# sourceMappingURL=appointments.service.js.map