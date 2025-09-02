import { IsBoolean, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreateDinoDto {

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  period: string;

  @IsNumber()
  @Min(0)
  height: number;

  @IsNumber()
  @Min(0)
  weight: number;

  @IsBoolean()
  carnivore: boolean = true;
}
