import { Article } from "./article.interface";

export interface GetArticleListResponse {
  msg: string;
  announcement_list: Article[];
}
