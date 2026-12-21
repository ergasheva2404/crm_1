import { Global, Module } from "@nestjs/common";
import { MailerModule } from "@nestjs-modules/mailer"
import { join } from "path";
import { HandlebarsAdapter } from '@nestjs-modules/mailer/adapters/handlebars.adapter';
import { EmailService } from "./email.service";

@Global()
@Module({
    imports :[
        MailerModule.forRoot( {
            transport : {
                service : "gmail",
                auth: {
                    user: "sayyoraergasheva41@gmail.com",
                    pass: "vgbr gvct uvnm fpjl"
                }
            }, 
            defaults: {
                from: "Najot ta'lim <sayyoraergasheva41@gmail.com>"
            },
            template: {
                dir: join(process.cwd(), "src", "templates"),
                adapter: new HandlebarsAdapter(),
            }


        })
    ],
    providers:[EmailService]
})

export class EmailModule{}