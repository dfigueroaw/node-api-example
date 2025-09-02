import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DinosaurModule } from './dinosaur/dinosaur.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      autoLoadEntities: true,
      synchronize: true,
    }),
    DinosaurModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
