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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClinicalNotesController = void 0;
const common_1 = require("@nestjs/common");
const clinical_notes_service_1 = require("./clinical-notes.service");
const clinical_notes_dto_1 = require("./dto/clinical-notes.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const client_1 = require("@prisma/client");
let ClinicalNotesController = class ClinicalNotesController {
    clinicalNotesService;
    constructor(clinicalNotesService) {
        this.clinicalNotesService = clinicalNotesService;
    }
    async create(req, dto) {
        return this.clinicalNotesService.create(req.user.id, dto);
    }
    async getByPatient(patientId) {
        return this.clinicalNotesService.findByPatient(patientId);
    }
};
exports.ClinicalNotesController = ClinicalNotesController;
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)(client_1.Role.DOCTOR),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, clinical_notes_dto_1.CreateClinicalNoteDto]),
    __metadata("design:returntype", Promise)
], ClinicalNotesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('patient/:patientId'),
    (0, roles_decorator_1.Roles)(client_1.Role.DOCTOR, client_1.Role.PATIENT),
    __param(0, (0, common_1.Param)('patientId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ClinicalNotesController.prototype, "getByPatient", null);
exports.ClinicalNotesController = ClinicalNotesController = __decorate([
    (0, common_1.Controller)('clinical-notes'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    __metadata("design:paramtypes", [clinical_notes_service_1.ClinicalNotesService])
], ClinicalNotesController);
//# sourceMappingURL=clinical-notes.controller.js.map