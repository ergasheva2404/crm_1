"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RolesGuard = void 0;
const common_1 = require("@nestjs/common");
const RolesGuard = (...roles) => (0, common_1.SetMetadata)("roles", roles);
exports.RolesGuard = RolesGuard;
//# sourceMappingURL=roles.js.map