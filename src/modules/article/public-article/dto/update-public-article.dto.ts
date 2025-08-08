import { PartialType } from '@nestjs/swagger';
import { CreatePublicArticleDto } from './create-public-article.dto';

export class UpdatePublicArticleDto extends PartialType(CreatePublicArticleDto) {}
