import { Article } from './article.interface';

export interface GetArticleByIdResponse {
  msg: string;
  announcement: Article;
}
