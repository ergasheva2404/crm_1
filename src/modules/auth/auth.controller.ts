import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { sendOTPDto } from './dto/send.otp.dto';
import { LoginDto } from './dto/login.dto';
import { LOADIPHLPAPI } from 'dns';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService : AuthService) {}


    @Post("login")
    login(@Body() payload : LoginDto){
        return this.authService.login(payload)
    }

    @Post("send-otp")
    sendOTP(@Body() payload : sendOTPDto) {
        return this.authService.sendOTP(payload)
    }
}
