import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Dinosaur } from './dinosaur.entity';
import { CreateDinoDto } from './dto/create-dino.dto';
import { UpdateDinoDto } from './dto/update-dino.dto';

@Injectable()
export class DinosaurService {
  constructor(
    @InjectRepository(Dinosaur)
    private readonly dinoRepo: Repository<Dinosaur>,
  ) {}

  async findAll(): Promise<Dinosaur[]> {
    return this.dinoRepo.find();
  }

  async findOne(id: number): Promise<Dinosaur> {
    const dino = await this.dinoRepo.findOneBy({ id });
    if (!dino) {
      throw new NotFoundException(`Dinosaur with id ${id} not found`);
    }
    return dino;
  }

  async create(createDinoDto: CreateDinoDto): Promise<Dinosaur> {
    const dino = this.dinoRepo.create(createDinoDto);
    return this.dinoRepo.save(dino);
  }

  async update(id: number, updateDinoDto: UpdateDinoDto): Promise<Dinosaur> {
    const exists = await this.dinoRepo.existsBy({ id });
    if (!exists) {
      throw new NotFoundException(`Dinosaur with id ${id} not found`);
    }
    return this.dinoRepo.save({ id, ...updateDinoDto });
  }

  async remove(id: number): Promise<void> {
    const exists = await this.dinoRepo.existsBy({ id });
    if (!exists) {
      throw new NotFoundException(`Dinosaur with id ${id} not found`);
    }
    await this.dinoRepo.delete({ id });
  }
}

