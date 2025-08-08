import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PublicArticleService } from './public-article.service';

@ApiTags('Public Article')
@Controller('public/article')
export class PublicArticleController {
  constructor(private readonly publicArticleService: PublicArticleService) {}

  @Get('list')
  findAll() {
    return this.publicArticleService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.publicArticleService.findOne(+id);
  }

  @Get('category/:category')
  findByCategory(@Param('category') category: string) {
    if (category === 'all') {
      return this.publicArticleService.findAll();
    }
    return this.publicArticleService.findByCategory(category);
  }
}
