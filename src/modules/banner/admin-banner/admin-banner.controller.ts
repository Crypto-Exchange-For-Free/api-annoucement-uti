import { Controller, Get, Post, Body, Patch, Param, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AdminBannerService } from './admin-banner.service';

@ApiTags('Admin Banner')
@Controller('admin/banner')
export class AdminBannerController {
  constructor(private readonly adminBannerService: AdminBannerService) {}

  @Get('fetch')
  findAll() {
    return this.adminBannerService.findAll();
  }

  @Patch('show/banner_id=:id')
  updateShow(
    @Param('id') id: string,
    @Body() updateAdminBannerDto: { show: boolean },
  ) {
    return this.adminBannerService.updateShowBanner(+id, updateAdminBannerDto.show);
  }
}
