import { Controller, Get, Query } from '@nestjs/common';
import { ItunesService } from './itunes.service';

@Controller('api/itunes')
export class ItunesController {
  constructor(private readonly itunesService: ItunesService) {}

  @Get('search')
  async searchTracks(@Query('term') term: string) {
    if (!term) return []; 
    return await this.itunesService.searchMusic(term);
  }
}