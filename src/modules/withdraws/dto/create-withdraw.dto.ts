import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateWithdrawDto {
  @ApiProperty({ example: 'Хаан банк' })
  @IsString()
  @IsNotEmpty()
  bank: string;

  @ApiProperty({ example: 'Сандуйжав Сансарбаяр' })
  @IsString()
  @IsNotEmpty()
  account_name: string;

  @ApiProperty({ example: '5084014340' })
  @IsString()
  @IsNotEmpty()
  account_number: string;

  @ApiProperty({ example: 'ИЮ85081177' })
  @IsString()
  @IsNotEmpty()
  document_number: string;

  @ApiProperty({ example: 100 })
  @IsNumber()
  @IsNotEmpty()
  amount: number;
}
