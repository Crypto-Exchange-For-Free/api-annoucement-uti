import { ApiProperty } from '@nestjs/swagger';

export class CreateWithdrawResponseDto {
  @ApiProperty({ example: 'create_withdraw_successfully' })
  message: string;

  @ApiProperty()
  status: number;

  @ApiProperty({ example: 'null' })
  errors: { [key: string]: any };
}
