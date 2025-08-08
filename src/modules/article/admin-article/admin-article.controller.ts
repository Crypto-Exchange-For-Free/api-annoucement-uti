import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AdminArticleService } from './admin-article.service';
import { CreateAdminArticleDto } from './dto/create-admin-article.dto';
import { UpdateAdminArticleDto } from './dto/update-admin-article.dto';
import { GetArticleByIdResponse } from './interfaces/get-article-by-id-response.interface';
import { GetArticleListResponse } from './interfaces/get-article-list-response.interface';

@ApiTags('Article')
@Controller('admin/article')
export class AdminArticleController {
  constructor(private readonly adminArticleService: AdminArticleService) {}

  @Post('create')
  async create(@Body() createAdminArticleDto: CreateAdminArticleDto) {
    return this.adminArticleService.create(createAdminArticleDto);
  }

  @Get('list')
  async findAll() {
    let result: GetArticleListResponse;
    const list = await this.adminArticleService.findAll();
    result = {
      msg: 'get_article_list_successfully',
      announcement_list: list,
    };
    return result;
  }

  @Get('find/:id')
  async findOne(@Param('id') id: number) {
    let result: GetArticleByIdResponse;
    const article = await this.adminArticleService.findOne(id);
    result = {
      msg: 'get_article_by_id_successfully',
      announcement: article,
    };
    return result;
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateAdminArticleDto: UpdateAdminArticleDto,
  ) {
    return this.adminArticleService.update(+id, updateAdminArticleDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.adminArticleService.remove(+id);
  }
}
