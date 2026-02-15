import { Controller,Post,Body, Get } from '@nestjs/common';
import { SupportService } from './support.service';

@Controller('support')
export class SupportController {
    constructor(private readonly supportService: SupportService) { }

    @Post('sendProblem')
    sendProblemConnec(@Body() problemData: any) {
        return this.supportService.sendProblemConnec(problemData);
    }
    @Get('connectionAlerts')
    getAllConnectionAlerts() {
        return this.supportService.getAllConnectionAlerts();
    }
    @Post('resolveAlert')
    resolveConnectionAlert(@Body() alertdata: any) {
        return this.supportService.resolveConnectionAlert(alertdata);
    }
    @Post('sendPasswordIssue')
    sendTemporaryPassword(@Body() problemData: any) {
        return this.supportService.sendTemporaryPassword(problemData);
    }
}
