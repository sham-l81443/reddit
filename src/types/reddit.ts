export interface RedditPost {
  id: string;
  title: string;
  selftext: string;
  selftext_html: string | null;
  url: string;
  ups: number;
  num_comments: number;
  upvote_ratio: number;
  author: string;
  subreddit: string;
  created_utc: number;
  domain: string;
  is_self: boolean;
}

export interface RedditResponse {
  kind: string;
  data: {
    after: string;
    dist: number;
    modhash: string;
    geo_filter: null;
    children: Array<{
      kind: string;
      data: RedditPost;
    }>;
  };
}
