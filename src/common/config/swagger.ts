import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

export const config = new DocumentBuilder()
    .setTitle('CRM')
    .addBearerAuth()
    .setDescription('The swaggers API description')
    .setVersion('1.0')
    .build();