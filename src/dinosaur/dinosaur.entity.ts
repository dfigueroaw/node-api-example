import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Dinosaur {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  period: string;

  @Column()
  height: number;

  @Column()
  weight: number;

  @Column({ default: true })
  carnivore: boolean;

}

