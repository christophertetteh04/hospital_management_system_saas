import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { PatientsModule } from './modules/patients/patients.module';
import { AppointmentsModule } from './modules/appointments/appointments.module';
import { DoctorsModule } from './modules/doctors/doctors.module';
import { BillingModule } from './modules/billing/billing.module';
import { PrescriptionsModule } from './modules/prescriptions/prescriptions.module';
import { LabReportsModule } from './modules/lab-reports/lab-reports.module';
import { PharmacyModule } from './modules/pharmacy/pharmacy.module';
import { MedicalRecordsModule } from './modules/medical-records/medical-records.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { PrismaModule } from './prisma/prisma.module';
import { RedisModule } from './redis/redis.module';
import { EventsModule } from './events/events.module';
import { ClinicalNotesModule } from './modules/clinical-notes/clinical-notes.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),
    PrismaModule,
    RedisModule,
    EventsModule,
    AuthModule,
    UsersModule,
    PatientsModule,
    AppointmentsModule,
    DoctorsModule,
    BillingModule,
    PrescriptionsModule,
    LabReportsModule,
    PharmacyModule,
    MedicalRecordsModule,
    NotificationsModule,
    AnalyticsModule,
    ClinicalNotesModule,
  ],
})
export class AppModule {}
