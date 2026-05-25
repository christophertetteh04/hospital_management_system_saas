"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const serve_static_1 = require("@nestjs/serve-static");
const path_1 = require("path");
const auth_module_1 = require("./modules/auth/auth.module");
const users_module_1 = require("./modules/users/users.module");
const patients_module_1 = require("./modules/patients/patients.module");
const appointments_module_1 = require("./modules/appointments/appointments.module");
const doctors_module_1 = require("./modules/doctors/doctors.module");
const billing_module_1 = require("./modules/billing/billing.module");
const prescriptions_module_1 = require("./modules/prescriptions/prescriptions.module");
const lab_reports_module_1 = require("./modules/lab-reports/lab-reports.module");
const pharmacy_module_1 = require("./modules/pharmacy/pharmacy.module");
const medical_records_module_1 = require("./modules/medical-records/medical-records.module");
const notifications_module_1 = require("./modules/notifications/notifications.module");
const analytics_module_1 = require("./modules/analytics/analytics.module");
const prisma_module_1 = require("./prisma/prisma.module");
const redis_module_1 = require("./redis/redis.module");
const events_module_1 = require("./events/events.module");
const clinical_notes_module_1 = require("./modules/clinical-notes/clinical-notes.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: (0, path_1.join)(__dirname, '..', 'uploads'),
                serveRoot: '/uploads',
            }),
            prisma_module_1.PrismaModule,
            redis_module_1.RedisModule,
            events_module_1.EventsModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            patients_module_1.PatientsModule,
            appointments_module_1.AppointmentsModule,
            doctors_module_1.DoctorsModule,
            billing_module_1.BillingModule,
            prescriptions_module_1.PrescriptionsModule,
            lab_reports_module_1.LabReportsModule,
            pharmacy_module_1.PharmacyModule,
            medical_records_module_1.MedicalRecordsModule,
            notifications_module_1.NotificationsModule,
            analytics_module_1.AnalyticsModule,
            clinical_notes_module_1.ClinicalNotesModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map