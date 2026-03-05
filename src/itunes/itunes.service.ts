import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class ItunesService {
  constructor(private configService: ConfigService) {}

  async searchMusic(term: string) {
    const baseUrl = this.configService.get<string>('ITUNES_BASE_URL');

    try {
      const response = await axios.get(`${baseUrl}?term=${term}&media=music&limit=12`);
      
      return response.data.results.map((item: any) => ({
        id: item.trackId,
        artist: item.artistName,
        song: item.trackName,
        album: item.collectionName,
        cover: item.artworkUrl100,
        previewAudio: item.previewUrl
      }));

    } catch (error) {
      throw new HttpException(
        'Error fetching data from external API', 
        HttpStatus.BAD_GATEWAY
      );
    }
  }
}