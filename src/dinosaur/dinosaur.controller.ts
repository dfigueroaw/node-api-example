import { Controller, Get, Post, Body, Param, Delete, Put, ParseIntPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { DinosaurService } from './dinosaur.service';
import { Dinosaur } from './dinosaur.entity';
import { UpdateDinoDto } from './dto/update-dino.dto';
import { CreateDinoDto } from './dto/create-dino.dto';

@Controller('dinosaurs')
export class DinosaurController {
  constructor(private readonly dinosaurService: DinosaurService) {}

  @Get()
  async findAll(): Promise<Dinosaur[]> {
    return this.dinosaurService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Dinosaur> {
    return this.dinosaurService.findOne(id);
  }

  @Post()
  async create(@Body() createDinoDto: CreateDinoDto): Promise<Dinosaur> {
    return this.dinosaurService.create(createDinoDto);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDinoDto: UpdateDinoDto,
  ): Promise<Dinosaur> {
    return this.dinosaurService.update(id, updateDinoDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.dinosaurService.remove(id);
  }
}

