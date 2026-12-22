import { MailerService } from "@nestjs-modules/mailer";
export declare class EmailService {
    private mailerService;
    constructor(mailerService: MailerService);
    sendEmail(email: string, code: number): Promise<void>;
}
