import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';

// Quita espacios al principio y al final: un motivo de solo espacios cuenta como vacío.
const recortar = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

// Un producto reclamado.
export class EnviarTransporteDto {
  @IsString()
  @MaxLength(100)
  @MinLength(1)
  numeroDeSeguimiento: string;

 
  @IsString()
  @MaxLength(100,{ message: 'EL maximo para el nombre son 100 caracteres.' } )
  @MinLength(5, { message: 'El nombre de la empresa de transporte tiene que tener al menos 5 letras' })
  empresaDeTransporte: string;}