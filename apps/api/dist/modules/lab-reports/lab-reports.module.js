"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LabReportsModule = void 0;
const common_1 = require("@nestjs/common");
const lab_reports_service_1 = require("./lab-reports.service");
const lab_reports_controller_1 = require("./lab-reports.controller");
let LabReportsModule = class LabReportsModule {
};
exports.LabReportsModule = LabReportsModule;
exports.LabReportsModule = LabReportsModule = __decorate([
    (0, common_1.Module)({
        controllers: [lab_reports_controller_1.LabReportsController],
        providers: [lab_reports_service_1.LabReportsService],
        exports: [lab_reports_service_1.LabReportsService],
    })
], LabReportsModule);
//# sourceMappingURL=lab-reports.module.js.map