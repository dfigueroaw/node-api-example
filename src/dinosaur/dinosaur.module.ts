import { Module } from '@nestjs/common';
import { DinosaurService } from './dinosaur.service';
import { DinosaurController } from './dinosaur.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dinosaur } from './dinosaur.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Dinosaur])],
  providers: [DinosaurService],
  controllers: [DinosaurController],
  exports: [TypeOrmModule],
})
export class DinosaurModule {}
