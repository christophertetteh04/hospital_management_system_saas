import { Module } from '@nestjs/common';
import { LabReportsService } from './lab-reports.service';
import { LabReportsController } from './lab-reports.controller';

@Module({
  controllers: [LabReportsController],
  providers: [LabReportsService],
  exports: [LabReportsService],
})
export class LabReportsModule {}
