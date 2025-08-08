import { ApiProperty } from '@nestjs/swagger';
import { IWithdrawHistory } from '../interfaces/withdraw-history.interface';

export class GetWithdrawHistoriesResponseDto {
  @ApiProperty({ example: 'get_withdraw_histories_successfully' })
  message: string;

  @ApiProperty()
  data: {
    list: IWithdrawHistory[];
    total: number;
  };

  @ApiProperty()
  status: number;

  @ApiProperty({ example: 'null' })
  errors: { [key: string]: any };
}
