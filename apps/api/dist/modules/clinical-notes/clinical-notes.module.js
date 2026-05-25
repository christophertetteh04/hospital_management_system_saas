"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClinicalNotesModule = void 0;
const common_1 = require("@nestjs/common");
const clinical_notes_service_1 = require("./clinical-notes.service");
const clinical_notes_controller_1 = require("./clinical-notes.controller");
let ClinicalNotesModule = class ClinicalNotesModule {
};
exports.ClinicalNotesModule = ClinicalNotesModule;
exports.ClinicalNotesModule = ClinicalNotesModule = __decorate([
    (0, common_1.Module)({
        controllers: [clinical_notes_controller_1.ClinicalNotesController],
        providers: [clinical_notes_service_1.ClinicalNotesService],
        exports: [clinical_notes_service_1.ClinicalNotesService],
    })
], ClinicalNotesModule);
//# sourceMappingURL=clinical-notes.module.js.map