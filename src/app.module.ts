import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ItunesModule } from './itunes/itunes.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, 
    }),
    ItunesModule,
  ],
})
export class AppModule {}