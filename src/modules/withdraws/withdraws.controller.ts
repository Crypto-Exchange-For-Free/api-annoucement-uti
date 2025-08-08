import {
  Controller,
} from '@nestjs/common';
import { WithdrawsService } from './withdraws.service';
import { ApiTags } from '@nestjs/swagger';
@ApiTags('Withdraw')
@Controller('private/withdraws')
export class WithdrawsController {
  constructor(private readonly withdrawsService: WithdrawsService) {}
}
