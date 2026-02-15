import { Controller,Post,Body,Get,Headers } from '@nestjs/common';
import { IncidentsService } from './incidents.service';

@Controller('incidents')
export class IncidentsController {
    constructor(private readonly incidentsService: IncidentsService) {}
    @Post('add')
    ajoutIncident(@Body() Incidata:any){
        return this.incidentsService.createIncident(Incidata);
    }
    @Get('filterByid')
    filterIncidentsbyId(@Headers('userId') idUser:string){
        return this.incidentsService.filterIncidentsbyId(idUser);
    }
    @Get('filterByAssignedTo')
    filterIncidentsbyAssignedto(@Headers('idUser') idUser:string){
        return this.incidentsService.filterIncidentsbyAssignedto(idUser);
    }
    @Get('all')
    getAllIncidents(){
        return this.incidentsService.getAllIncidents();
    }
    @Post('assign')
    assignIncident(@Body() assign:any){
        return this.incidentsService.assignIncident(assign.incidentId, assign.technicianId);
    }
    @Post('resolve')
    resolveIncident(@Body() Id:any){
        return this.incidentsService.resolveIncident(Id.incidentId);
    }
}
