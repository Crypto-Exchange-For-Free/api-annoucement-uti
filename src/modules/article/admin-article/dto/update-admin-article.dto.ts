import { PartialType } from '@nestjs/swagger';
import { CreateAdminArticleDto } from './create-admin-article.dto';

export class UpdateAdminArticleDto extends PartialType(CreateAdminArticleDto) {
    state?: boolean;
    headline?: string;
    body?: string;
    description?: string;
    photo_url?: string;
    priority?: number;
    tags?: string;
    category?: string;
}
