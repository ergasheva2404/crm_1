"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const swagger_1 = require("@nestjs/swagger");
exports.config = new swagger_1.DocumentBuilder()
    .setTitle('CRM')
    .addBearerAuth()
    .setDescription('The swaggers API description')
    .setVersion('1.0')
    .build();
//# sourceMappingURL=swagger.js.map