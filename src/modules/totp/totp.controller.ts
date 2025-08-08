import {
  Controller,
  // , Get, Param
} from '@nestjs/common';
import {
  //  ApiOkResponse, ApiParam,
  ApiTags,
} from '@nestjs/swagger';
// import { TotpService } from './totp.service';

//TODO: For Develop
@ApiTags('Totp')
@Controller('public/totp')
export class TotpController {
  // constructor(private readonly totpService: TotpService) {}
  // @ApiOkResponse({
  //   description: 'Get Totp',
  // })
  // @ApiParam({ name: 'uid', type: String })
  // @Get('/:uid')
  // async getTotp(@Param('uid') uid: string) {
  //   return this.totpService.getTotp(uid);
  // }
}
