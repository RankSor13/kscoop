/**
 * Korean Showbiz News — structured dataset
 * Compiled from real-time web search results (web_search via z-ai SDK)
 * and image-search results (image-search via z-ai SDK).
 *
 * Last refreshed: 2026-06-17
 * Refresh policy: daily (see /api/refresh and GitHub Action)
 */

import { ARTICLE_BODIES } from "./article-bodies";

export type NewsCategory = "gossip" | "upcoming" | "trending" | "casting";

/**
 * Structured article body block.
 * The body is an ordered list of blocks rendered by ArticleView with proper
 * HTML semantics (H2/H3/List/Quote) for SEO.
 *
 * Inline markdown links are supported inside `text` and `items` fields using
 * the syntax: [link text](https://example.com) for external links, or
 * [link text](/article/slug) for internal links to other K-Scoop articles.
 * The renderer converts these to <a rel="nofollow"> (external) or <Link>
 * (internal) elements.
 */
export type BodyBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "ul"; items: string[] };

export interface NewsItem {
  id: string;
  slug: string; // SEO-friendly URL slug, e.g. "kim-soo-hyun-returns-after-ai-scandal"
  title: string;
  summary: string;
  /** Full article body as structured blocks (auto-generated, see article-bodies.ts). */
  body?: BodyBlock[];
  /** Optional "Key Takeaways" list — rendered as a featured-snippet box at the top. */
  takeaways?: string[];
  category: NewsCategory;
  source: string;
  sourceUrl: string;
  date: string; // ISO date
  image: string;
  tags: string[];
  hot?: boolean;
}

export interface ActorProfile {
  id: string;
  name: string;
  role: string;
  blurb: string;
  image: string;
  tags: string[];
  followers: string;
}

export interface UpcomingSeries {
  id: string;
  title: string;
  premiere: string;
  platform: string;
  genre: string;
  cast: string;
  image: string;
  hype: number; // 1-10
}

// ---------------------------------------------------------------------------
// IMAGES  (sourced from image-search, OSS-hosted and embeddable)
// ---------------------------------------------------------------------------
const IMG = {
  kimsoohyun: "https://sfile.chatglm.cn/images-ppt/5eb965d0a16d.jpg",
  kimsoohyun2: "https://sfile.chatglm.cn/images-ppt/ef8859b912a1.jpeg",
  kimsoohyun3: "https://sfile.chatglm.cn/images-ppt/fd4c601b5fe6.jpg",
  suzy: "https://sfile.chatglm.cn/images-ppt/9753f73fb4bf.jpeg",
  suzy2: "https://sfile.chatglm.cn/images-ppt/7005fc244e1e.jpg",
  suzy3: "https://sfile.chatglm.cn/images-ppt/7aaa49d4c254.jpg",
  actor: "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
  actor2: "https://sfile.chatglm.cn/images-ppt/ed0f3015934b.jpg",
  actor3: "https://sfile.chatglm.cn/images-ppt/7da970fc4899.jpg",
  actress: "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
  actress2: "https://sfile.chatglm.cn/images-ppt/3c6e73d2afc8.jpg",
  actress3: "https://sfile.chatglm.cn/images-ppt/6d00315c286c.jpg",
  kdrama: "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
  kdrama2: "https://sfile.chatglm.cn/images-ppt/6f7c0678c6c8.jpg",
  kdrama3: "https://sfile.chatglm.cn/images-ppt/e0889b4a1796.jpg",
  couple: "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
  couple2: "https://sfile.chatglm.cn/images-ppt/872e9713158b.jpeg",
  couple3: "https://sfile.chatglm.cn/images-ppt/634893b016ce.jpg",
  kpop: "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
  kpop2: "https://sfile.chatglm.cn/images-ppt/c53b0fd76043.jpg",
  kpop3: "https://sfile.chatglm.cn/images-ppt/f96b903a5171.jpg",
  seoul: "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
  seoul2: "https://sfile.chatglm.cn/images-ppt/3f0edfe4b431.jpg",
  seoul3: "https://sfile.chatglm.cn/images-ppt/9ef0fa8b8fa0.jpg",
};

// ---------------------------------------------------------------------------
// NEWS ARTICLES  (curated from web_search results above)
// ---------------------------------------------------------------------------
export const NEWS: NewsItem[] = [
  {
    "id": "live-1798902026989-1",
    "slug": "park-bo-young-and-gong-myung-face-dating-rumors",
    "title": "Park Bo Young and Gong Myung Face Dating Rumors ...",
    "summary": "Park Hyung Sik Boldly Denied Romantic Involvement With Actress Park Bo Young As of January 25th, actor Hyungsik has addressed the dating rumors with Park Bo ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DramaSlave/posts/park-bo-young-and-gong-myung-face-dating-rumors-after-reported-sightings-agency/1750842086613387/",
    "date": "2027-01-02",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798902027301-2",
    "slug": "dispatch-reports-park-bo-young-and-gong",
    "title": "DISPATCH REPORTS PARK BO YOUNG AND GONG ...",
    "summary": "Park Hyung Sik Boldly Denied Romantic Involvement With Actress Park Bo Young As of January 25th, actor Hyungsik has addressed the dating rumors with Park Bo ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/photo.php?fbid=122296388126087952&set=a.122143787864087952&type=3",
    "date": "2027-01-02",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798902027475-3",
    "slug": "dispatch-exposes-park-bo-young-and-gong-myungs",
    "title": "Dispatch Exposes Park Bo-young and Gong Myung's ...",
    "summary": "Park Hyung Sik Boldly Denied Romantic Involvement With Actress Park Bo Young As of January 25th, actor Hyungsik has addressed the dating rumors with Park Bo ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/love.kdrama/posts/1818446573178684/",
    "date": "2027-01-02",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798902027590-4",
    "slug": "park-bo-young-reacts-as-her-dating-secret-with-4-year",
    "title": "Park Bo Young Reacts As Her Dating Secret With 4-Year ...",
    "summary": "Park Bo Young Reacts As Her Dating Secret With 4-Year-Younger Gong Myung Gets Revealed, 'A Bit Shy'. Park Bo Young and Gong Myung's fans are excited as the ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "bollywoodshaadis.com",
    "sourceUrl": "https://www.bollywoodshaadis.com/articles/park-bo-young-and-gong-myung-88208",
    "date": "7 hours ago",
    "image": "https://www.bollywoodshaadis.com/img/article-l-20271113144647686000-xl.webp",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798902028017-5",
    "slug": "congratulations-to-the-new-couple-in-town-gong-myung",
    "title": "congratulations to the new couple in town Gong Myung (공명 ...",
    "summary": "Korean media outlet Dispatch has exclusively revealed that actress Park Bo-young (36) and actor Gong Myung (32) are dating! K-gossip & Korean!",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dhr2-dvNoWr/",
    "date": "7 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798902028418-6",
    "slug": "the-agency-of-park-bo-young-and-gong-myoung",
    "title": "The agency of Park Bo-young and Gong Myoung ...",
    "summary": "The agency of Park Bo-young and Gong Myoung confirmed Saturday that the two South Korean actors are in a relationship, Korean entertainment website Soompi ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100084645005614/posts/the-agency-of-park-bo-young-and-gong-myoung-confirmed-saturday-that-the-two-sout/1169048722593284/",
    "date": "2027-01-02",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798820315344-1",
    "slug": "namoo-actors-revealed-on-december-31-that-a-criminal",
    "title": "Namoo Actors revealed on December 31 that a criminal ...",
    "summary": "Woman Sentenced for Falsely Accusing Actor Gong Yoo of Harassment.☹️ A woman in her 40s has been given a suspended prison sentence for posting false and ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/aigoo.net/posts/namoo-actors-revealed-on-december-31-that-a-criminal-complaint-concerning-malici/1239352585419506/",
    "date": "2027-01-01",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798820315713-2",
    "slug": "kim-soo-hyuns-legal-troubles-continue-with-massive",
    "title": "Kim Soo Hyun's Legal Troubles Continue With Massive ...",
    "summary": "Kim Soo Hyun is facing another major legal dispute, as his agency Gold Medalist has filed a lawsuit against Homeplus demanding 1.045 billion won ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=9pI6gkdH26k",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798820316499-3",
    "slug": "youtuber-arrested-for-using-ai-to-destroy-k-stars-career",
    "title": "YouTuber Arrested For Using AI To Destroy K-Star's Career!",
    "summary": "... actor. Investigators say the YouTuber manipulated a voice recording and faked text messages to falsely claim that the star had dated an actress when she was ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=r2ZKcqpqv2M",
    "date": "2027-01-01",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798820317167-4",
    "slug": "netflix-k-drama-list-2026-17-upcoming-shows-revealed",
    "title": "Netflix K-Drama List 2026: 17 Upcoming Shows Revealed",
    "summary": "Netflix Korea 2026 Drama Lineup 1.Can This Love Be Translated ( released) 2.Boyfriend on Demand (March 02) 3.Take Charge of My Heart 4.Our Sticky Love ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/netflixkoreanseries/posts/42309011182031710/",
    "date": "2027-01-01",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798820317313-5",
    "slug": "10-best-k-dramas-of-2026",
    "title": "10 Best K-Dramas Of 2026",
    "summary": "10 Best K-Dramas Of 2026 · 10 The East Palace · 9 The Remarried Empress · 8 Bloodhounds Season 2 · 7 The Art of Sarah · 6 Four Hands, Two Sonatas · 5 Dead-End Job · 4 ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "screenrant.com",
    "sourceUrl": "https://screenrant.com/best-k-drama-shows-2026-ranked/",
    "date": "2 days ago",
    "image": "https://static0.srcdn.com/wordpress/wp-content/uploads/2026/12/kim-moo-yul-in-teach-you-a-lesson-1x1.jpg?w=1600&amp;h=900&amp;fit=crop",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798820318145-6",
    "slug": "netflix-has-released-a-total-of-16-exclusive-original-korean",
    "title": "Netflix has released a total of 16 exclusive original Korean ...",
    "summary": "Upcoming K-Dramas Premiering on Netflix in 2026: 1. The Wonderfools 2. Bloodhounds S2 3. Show Business 4. East Palace 5. Boyfriend On Demand 6. The Art Of ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/hyeong2023.kd/posts/netflix-has-released-a-total-of-16-exclusive-original-korean-drama-in-2026-1-can/1132944649780670/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798732591655-1",
    "slug": "song-kang-actor-takes-legal-action-against-malicious",
    "title": "Song Kang — Actor Takes Legal Action Against Malicious ...",
    "summary": "Actor Song Kang's agency Namoo Actors files a police complaint against malicious commenters, vowing strict legal action without leniency or settlement.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "en.koreadaily.com",
    "sourceUrl": "https://en.koreadaily.com/song-kang-legal-action-malicious-commenters/",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798732592009-2",
    "slug": "song-kangs-agency-files-criminal-complaint-over-malicious",
    "title": "Song Kang's agency files criminal complaint over malicious ...",
    "summary": "Namoo Actors announces legal action against malicious posts targeting Song Kang after collecting evidence through fan reports and its own monitoring.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "t.co",
    "sourceUrl": "https://t.co/jaWpfI0Xd5",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798732592112-3",
    "slug": "song-kangs-agency-takes-strong-legal-action-against",
    "title": "Song Kang's Agency Takes Strong Legal Action Against ...",
    "summary": "Song Kang's agency is taking strong legal action against malicious online comments targeting him. posted malicious content targeting our artist Song Kang.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "soompi.com",
    "sourceUrl": "https://www.soompi.com/article/1901748wpp/song-kangs-agency-takes-strong-legal-action-against-malicious-posts",
    "date": "12 hours ago",
    "image": "https://0.soompi.io/wp-content/uploads/2026/12/31132143/song-kang-2026.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798732592349-4",
    "slug": "it-always-hurts-thoughttrendss-s",
    "title": "It always hurts | Thoughttrendss S",
    "summary": "The video is a social media clip about the breakup of a famous South Korean celebrity couple, identified by visuals as Song Joong-ki and Song Hye-kyo.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61594845312863/videos/it-always-hurts/1652168639917981/",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798732593048-5",
    "slug": "ex-befirsts-ryoki-miyama-and-shuri-split-16-months",
    "title": "Ex-BE:FIRST's Ryoki Miyama and Shuri split 16 months ...",
    "summary": "Ryoki Miyama and actress Shuri confirmed on 31 December. Ryoki Miyama and Shuri split 16 months after wedding amid alleged Hana no Maria musical affair scandal",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "m.dailyhunt.in",
    "sourceUrl": "https://m.dailyhunt.in/news/india/english/indiatimes-epaper-indtimes/exbefirsts+ryoki+miyama+and+shuri+split+16+months+after+wedding+amid+alleged+hana+no+maria+musical+affair+scandal-newsid-n738263977",
    "date": "2 hours ago",
    "image": "https://assets-news-bcdn.dailyhunt.in/cmd/resize/1200x630_75/fetchdata20/images/e7/94/f1/e794f1aaf1692a541fc8c61235ed954925018cf2d32315674a62bf8a65495afe.webp",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798732593484-6",
    "slug": "song-kang-takes-legal-action-against-malicious",
    "title": "Song Kang Takes Legal Action Against Malicious ...",
    "summary": "Song Kang is taking legal action against people who posted malicious comments about him. On December 31, his agency Namoo Actors announced on its official ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "news.mydramalist.com",
    "sourceUrl": "https://news.mydramalist.com/article/30110-song-kang-legal-action-malicious-commenters",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798645682816-1",
    "slug": "actress-abruptly-deletes-social-media-post-after",
    "title": "Actress Abruptly Deletes Social Media Post After ...",
    "summary": "The actress in question, Ryu Da In, recently made a belated Christmas update on her Instagram featuring multiple candid pictures.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/news/actress-abruptly-deletes-social-media-post-after-accidentally-revealing-actor-boyfriend/",
    "date": "3 hours ago",
    "image": "https://image.koreaboo.com/2026/12/rdi.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798645683522-2",
    "slug": "jung-ga-eun-addresses-ring-swapping-suspicions-over",
    "title": "Jung Ga-eun addresses ring-swapping suspicions over ' ...",
    "summary": "Jung Ga-eun, an actress who made headlines after an appraisal found that her wedding ring might be counterfeit when she tried to sell it following her ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "mt.co.kr",
    "sourceUrl": "https://www.mt.co.kr/en/entertainment/2026/12/29/2026122916590752873",
    "date": "1 day ago",
    "image": "https://thumb.mt.co.kr/cdn-cgi/image/w=1200,h=662,fit=cover,f=auto,quality=high,sharpen=2,g=face/21/2026/12/2026122916590752873_1.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798645684290-3",
    "slug": "season-31s-yeong-ho-responds-to-ok-suns-allegations",
    "title": "Season 31's Yeong-ho Responds to Ok-sun's Allegations",
    "summary": "Yeong-ho said he had decided not to respond but posted because his current girlfriend had been harmed. subjected to insults about her appearance and personal ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "mk.co.kr",
    "sourceUrl": "https://www.mk.co.kr/en/hot-issues/12244778",
    "date": "2 days ago",
    "image": "https://pimg.mk.co.kr/news/cms/202612/29/news-p.v1.20261229.39b630fc39274d65ae091a8edc953242_R.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798645689972-4",
    "slug": "korean-actress-addresses-viral-controversy13-years-later",
    "title": "Korean Actress Addresses Viral Controversy...13 Years Later",
    "summary": "Another notable scandal involves actor Kim Seon-ho, who faced severe criticism after his ex-girlfriend accused him of coercing her into an abortion. Kim ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/korean-actress-addresses-viral-controversy13-years-later/1235930095761409/",
    "date": "2026-12-30",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798645690255-5",
    "slug": "actor-gong-hyung-jin-whose-business-reportedly-failed",
    "title": "Actor Gong Hyung-jin, whose business reportedly failed ...",
    "summary": "Actor Gong Hyung-jin, whose business reportedly failed, has been delinquent on corporate health insurance premiums for 18 months… “Plans to close down”. By Ahra ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "mt.co.kr",
    "sourceUrl": "https://www.mt.co.kr/en/entertainment/2026/12/30/2026123014595636589",
    "date": "7 hours ago",
    "image": "https://thumb.mt.co.kr/cdn-cgi/image/w=1200,h=872,fit=cover,f=auto,quality=high,sharpen=2,g=face/21/2026/12/2026123014595636589_1.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798645691282-6",
    "slug": "an-incredible-watch-list-of-korean-dramas-released-2022",
    "title": "An Incredible Watch List of Korean Dramas Released 2022 ...",
    "summary": "Disney+ Hotstar has 10 new K-dramas for 2026 and your popcorn is already on standby ✨ Sweet romances, dramatic plot twists and your next obsession, all in ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DhZI-zvCP63/",
    "date": "2026-12-30",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798560619492-1",
    "slug": "korean-actors-who-break-up-in-2026-lee-jong-suk-and-more",
    "title": "Korean Actors Who Break Up in 2026: Lee Jong Suk & More",
    "summary": "It begins with actor Jo Jung-suk and singer Gummy, noted as having dated for 5 years, shown in a wedding photo. Next is actor Namkoong- min and Jin Ah-reum, ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/dramaevolution/videos/korean-actors-who-break-up-in-2026/1813474159725503/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798560620434-2",
    "slug": "korean-stars-removed-from-variety-shows-viral-claims-vs",
    "title": "Korean Stars Removed From Variety Shows: Viral Claims vs ...",
    "summary": "Seo Yea-ji, Kim Ji-won, and Han So-hee—were removed or withdrew from variety shows over scheduling, creative disputes, or controversy.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/waseem.ahmed.372559/videos/a-viral-graphic-claims-top-korean-starsincluding-lee-jong-suk-ji-chang-wook-kim/1204230955283202/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798560621162-3",
    "slug": "kim-hye-yoons-father-seeks-divorce-help-kpopmap",
    "title": "Kim Hye-yoon's Father Seeks Divorce Help - Kpopmap",
    "summary": "Next, Koo Hye-sun and Ahn Jae-hyun's social-media-played-out breakup is described with emphasis on exposed texts and accusations. The third case, Seo Taiji and ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/kim-hye-yoons-father-seeks-divorce-help/1070795856037927/",
    "date": "2026-12-29",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798560622552-4",
    "slug": "kim-hye-yoon-finally-reveals-her-boyfriend",
    "title": "Kim Hye yoon Finally Reveals her boyfriend",
    "summary": "Welcome to H and H Media, your go-to place for Hollywood & Asian celebrity news! Kim Hye-yoon's journey to success wasn't easy.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=uN8EPnYWX6Y",
    "date": "18 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798560623452-5",
    "slug": "all-2026-kdramas-104-shows",
    "title": "All 2026 KDramas (104 shows)",
    "summary": "The Substitute Korean Drama - 2026, Release: November 23 – December 21, Release: December 11 – December 25, 2026 Network: Netflix Where to watch: Netflix My ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "mydramalist.com",
    "sourceUrl": "https://mydramalist.com/list/Lp6xxwY4?page=2",
    "date": "13 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798560623906-6",
    "slug": "33-kdramas-coming-in-2026-ultimate-year-for",
    "title": "33 Kdramas Coming in 2026: Ultimate Year for ...",
    "summary": "'MADE IN KOREA S02' releasing 9 Sep on Disney+, Featured titles include 'The Husband' Disney+, July 4), 'A Shop For Killers 2' (Action/Thriller, Disney+, July ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61589975070272/videos/33-kdramas-coming-in-2026-so-many-good-kdramas-are-comingg-2026-is-set-to-be-the/1814923462949260/",
    "date": "2026-12-29",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798482442068-1",
    "slug": "actor-kim-woo-seok-and-actress-kang-na-eon-broke-up",
    "title": "Actor Kim Woo Seok & actress Kang Na Eon — broke up🙀🙀🙀",
    "summary": "South Korean actors Kim Woo Seok and Kang Na Eon have broken up after dating for approximately two years. maintaining an informational, gossip-news tone ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61586541503733/videos/actor-kim-woo-seok-actress-kang-na-eon-broke-up-shorts-shorts-shortsfeed-shortdr/1741491544214754/",
    "date": "2026-12-28",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798482443819-2",
    "slug": "actor-kim-soo-hyun-is-staging-a-legal-battle-against",
    "title": "Actor Kim Soo-hyun is staging a legal battle against ...",
    "summary": "Actor Kim Soo-hyun is staging a legal battle against financially struggling discount chain Homeplus over 1.04 billion won ($783,000) in unpaid ad modeling fees.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/thekoreatimes/posts/actor-kim-soo-hyun-is-staging-a-legal-battle-against-financially-struggling-disc/1503303748642052/",
    "date": "2026-12-28",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798482443960-3",
    "slug": "korean-star-seemingly-caught-lying-following-marriage",
    "title": "Korean Star Seemingly Caught Lying Following Marriage ...",
    "summary": "A Korean star has announced both his marriage to a non-celebrity woman and the news of expecting a child, drawing renewed attention to his awkward remarks. ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/news/korean-star-seemingly-caught-lying-marriage-premarital-pregnancy-announcement/",
    "date": "5 days ago",
    "image": "https://image.koreaboo.com/2026/12/Heo-Kyung-Hwan-FI-2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798482444656-4",
    "slug": "jo-yun-hui-recommends-marriage-despite-divorce",
    "title": "Jo Yun-hui Recommends Marriage Despite Divorce",
    "summary": "This Gossip Grid video examines rumors surrounding South Korean actress Jun Ji Hyun and her husband, businessman Choi Jun Hyuk.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/jo-yun-hui-recommends-marriage-despite-divorce/29771150835873375/",
    "date": "2026-12-28",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798482446041-5",
    "slug": "sm-entertainment-confirms-fate-of-2-male-idols-following",
    "title": "SM Entertainment Confirms Fate Of 2 Male Idols Following ...",
    "summary": "This week, an old magazine piece returned to the spotlight, claiming that two popular male idols from the same group were secretly in a relationship",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/photo.php?fbid=1234149245939494&set=a.195828639771565&type=3",
    "date": "2026-12-28",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798482446307-6",
    "slug": "seolhyun-faces-another-acting-backlash-for-tantara",
    "title": "Seolhyun Faces Another Acting Backlash for 'Tantara'",
    "summary": "Seolhyun faces renewed criticism over her pronunciation and emotional delivery in Netflix's Tantara, raising questions about her growth as an actress.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "kbizoom.com",
    "sourceUrl": "https://kbizoom.com/seolhyun-acting-controversy-tantara-netflix/",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798383607317-1",
    "slug": "korean-actors-who-break-up-in-2026-dramaevolution",
    "title": "Korean Actor's Who Break Up In 2026 | Dramaevolution",
    "summary": "It covers five pairings: Jung Kyung-ho and Girls' Generation's Sooyoung, who ended their 14-year relationship in June citing busy schedules and remaining ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESoQEBxCJF1wM4CjLDcniz7kGDJadU3ysxdNnkCIknDog5hqYqWLkoY919oL2BUnjQPMYNlWUtuhBal7IHFnmCgf4yhYhH9Ad6Pip1PcM3jytZWB27cv7mqPOGS9EUv-bOBxvcoOGazFwYo9Kf5avzum9vtm84ISBwTthRFmgxHZnny8cWhTM7pmW9_8JJJQ7-NU8OBr9BunbeL0eM2Gu_YeLUNg&gsessionid=CQn6FsvG5G3AkSY12IdBCpg_qcjMW2LXaOaOrUHop2Ki5DFn5-0yww",
    "date": "2026-12-27",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798383607471-2",
    "slug": "2027-disney-kdrama-lineup-teaser",
    "title": "2027 Disney+ Kdrama Lineup Teaser",
    "summary": "'Your Personal Taxi' (Netflix, Oct 1); 'Doctor X: Mafia in White' November 2026: Romance, Action & More 'The Remarried Empress' (Hulu/Disney+, Nov 4), ' ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAES0QEBxCJF120Jd2bmmly5WKmCd5KvE5KJx2a-wEh3XXIk1WWLOhFuF5unEp7eMS8kuv9oHM3nKsFlgYCg0Gt_5RhDUArrwwKn0mPWaAgX4nLDvoa_7Pa6o3sMpBtfcz34_s54QkwObvrBWNWw7hnuPaDgv0PXaHOyNZX8xiHU3w66_2sqP4cDsP3NXEEzdyzbk1xu1enZZVvJhJLiQ-67COAV28zuGf8DBFAukZaLIMgobfU6VrGHU9gcKmxEq1qJ2rc9rnwgnDyqSkkqO8FuAwhLfA&gsessionid=W88uDKlw95iHAkBEHFC0unc1NbENaL9DmvFaYVdTf81Kk33vXACwZQ",
    "date": "2026-12-27",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798383607603-3",
    "slug": "new-releases-on-disney-hulu-and-espn-in-january-2027",
    "title": "New Releases On Disney+, Hulu & ESPN In January 2027",
    "summary": "... upcoming K-drama series Portraits of Portraits of Delusion, Disney+ & Hulu. Release Date: January 6 (4-Episode Premiere). New Episodes Release Date: January 13.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESfAHEIkXXlO-5hJoucC8prq_7h92BlUohIuZ6Udib8946iOH2oe0Qb7LMpAGSdgcPbVTYM-m-_zzKVOhfbDu4gNszVBQ4MoHUTrgbY4hmDBk2Pv6TqnUgHUcGx2HMA2GClOGIlNq6WKnuQZRajdRqg0751J6n6e8q_tnNED8&gsessionid=W88uDKlw95iHAkBEHFC0unc1NbENaL9DmvFaYVdTf81Kk33vXACwZQ",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798383607905-4",
    "slug": "10-best-k-dramas-of-2026-that-took-over-the-world",
    "title": "10 Best K-Dramas of 2026 That Took Over the World ...",
    "summary": "2026 delivered nonstop hits from January right through Christmas. K-dramas of 2026 across Netflix, Disney+, A Shop for Killers Season 2 — Disney+",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESaQHEIkXX0EWXITC_xBQxwS-dz_just_cW8bMao_Ljsq-8_dATO18FpTrBYLhg5Q-tEWtocGHx7hlU3VWCX7NQ5w3PsOl5Vz4hYtSFTdXXT1VpXF2vV7Jcl7Qtw53fXSM7oJq54Yjs-mzEA&gsessionid=W88uDKlw95iHAkBEHFC0unc1NbENaL9DmvFaYVdTf81Kk33vXACwZQ",
    "date": "2026-12-27",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798383608037-5",
    "slug": "even-west-end-and-broadway-stars-have-their-own-fangirl",
    "title": "Even West End and Broadway stars have their own fangirl ...",
    "summary": "Theater actress Joanna Ampil shares her love for South Korea and opens up about being a proud BTS fan. Watch the full conversation on Beyond the Exchange. K- ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/ANCalerts/posts/even-west-end-and-broadway-stars-have-their-own-fangirl-moments-theater-actress/1692648966226611/",
    "date": "2026-12-27",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798383608309-6",
    "slug": "k-pop-origins-how-it-all-started-in-pop-culture-sugenious",
    "title": "K-Pop Origins: How It All Started in Pop Culture | Sugenious",
    "summary": "This video provides a roundup of recent viral news and controversy in the K-pop industry. Key topics include a viral video of Jang-Hao that sparked controversy, ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESuQEBxCJF19_xq6MeKKfS24QCIWGcORVFH0hSO5u1Ec6rStZyZ-ah2KUL1G8akQcBewy30olF2qu4hrbTtw8tAXsyTNHe5mpm3L9YPcLP6q4f4aF82pKYPNJWoYLCyIy1RPh_wtRJ_hSx-3Dir7ihom5--RzwW5_Uxl0wvObfPkG4Shxe7l23JNwKkBCi6MFSHVtXJpt2aOuMSBDBD2s2nhnpoUsqTpy2yf7O8eN2_63ma-VYKkktRp1pGw&gsessionid=FpECPBCVazUwFo4r4QOL1E17B6xAkzRxmquo59NvoE4TEzzOxQRncQ",
    "date": "2026-12-27",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798295903045-1",
    "slug": "korean-actors-and-their-breakthrough-drama-of-2026",
    "title": "Korean Actors and Their Breakthrough Drama of 2026",
    "summary": "First, actor Bae Nara is shown, followed by actress Han Jae-ha, with a split-screen declaring they 'Start dating in 2026.' Next, Shin Eun-soo is paired with ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61572510481305/videos/korean-actors-and-their-breakthrough-drama-of-2026-kimyoojung-kimyoungdae-kimseo/1690246189417567/",
    "date": "2026-12-26",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798295904079-2",
    "slug": "from-0-at-age-18-to-multimillion-dollar-icons-kim-tae-hee",
    "title": "From $0 at age 18 to multimillion-dollar icons, Kim Tae-hee ...",
    "summary": "The video is a fast-paced K-celebrity gossip reel from 'Viral Korea' dated September 6, 2026, addressing rumors about actors Hyun Bin and Son Ye Jin, known as ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAES1QEBxCJF12Iacbmv5vqkZ0yD5NvJPOEWc3PNBiy6ytUV301fhCTaKGJRD6Ktow4va6vopYQJ7ea_ElUnTD2eTlmh3072CZDqULL0X9epTNzlfhBA-sQiyEATXZtohrdhIPKmBbhPi6DhEwHJqc3A4ldGOOWBxVM7El-YtE0M_DmVTRp8cD6lU3z1ZUeumU6LiY_fn8KHrXI9Ch2ciIXukuBoe7UNCYhV95Qn0Tu2LfsTT4crPukc1X5XGccN-dbyrRcdHt_c4QPqTbPsNkjINlrD1uIVhxw&gsessionid=mGDLqdI_H3V4b87P9kRb6hoFgvV2syivsPZge-kTdo8vfFOTEn0ULQ",
    "date": "2026-12-26",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798295905722-3",
    "slug": "news-nyc-mayors-office",
    "title": "News - NYC Mayor's Office",
    "summary": "Read the latest press releases, executive orders, statements, and transcripts from the NYC Mayor's Office.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESZAHEIkXXqtXzWFO4D8HlXE8ue0-gtpSXyo9oyM3nLkIbRqCLUoPL0-FHWQz0iTIHX3q1mJ-Zb7lGbUYq36AItXmWxqBeTmQbsm9NrLDWqVAtmM9Im_vxhpqlQVFHynhAXlNPReI&gsessionid=mGDLqdI_H3V4b87P9kRb6hoFgvV2syivsPZge-kTdo8vfFOTEn0ULQ",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798295905950-4",
    "slug": "news-the-white-house",
    "title": "News – The White House",
    "summary": "The latest transcripts, proclamations, executive orders, and press releases from The White House.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESXgHEIkXXDPI9zRNQCcDvUDuUQxWzCO4DPM68mpRZ-9sGEoyPAHdDLCR-z1XhuUqsO5ESuqyo7UWMjt2AdizFTLLZ9CoZxkk31lcEjWyeNVD7QsIc3fvXp5uClk82ZQQ&gsessionid=mGDLqdI_H3V4b87P9kRb6hoFgvV2syivsPZge-kTdo8vfFOTEn0ULQ",
    "date": "1 day ago",
    "image": "https://www.whitehouse.gov/wp-content/uploads/2025/01/WH47-Social-Share-Card-Navy-1200x628-1.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798295906110-5",
    "slug": "january-2026watch-with-trailers-new-k-dramas",
    "title": "JANUARY 2026🫰Watch with Trailers!❤️ NEW K-DRAMAS ...",
    "summary": "Hi everyone! Just to add a little more information about Hometown Romance: the drama will be available on Disney+ in select regions. If Disney+ doesn't ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=4T7BbJgjtGU",
    "date": "2026-12-26",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798295906870-6",
    "slug": "ready-for-more-k-series-disney-unveiled-its",
    "title": "READY FOR MORE K-SERIES? 🎬 Disney+ unveiled its ...",
    "summary": "Disney+ Korea unveils the K-drama/Variety Show lineup for the first half of 2026. 'Perfect Crown' - IU, Byeon WooSeok 'The Remarried Empress' - Shin MinAh, Ju ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESzQEBxCJF12RoB0dYJVBVhVd0QWUOczq0zTB0pphO5RdI3zx63Jv0cJmpSff1jsN7TcRSTNCfCTO1Ye8h0kbNefxmOfM_G67-188f6gdWlVJ3LUnnFhwuKdd8GA79CoiQPFvECVHXi8UxWUZ4SkWwSIdxv8d89ptGS9QemIlk35CQ9dMHKdCtJ9CTHOfiouiYbfLDJyrtfytGZj_9dSd0OFfQOWmqLw7h8ZkhvCnKAyMy4qUQZ2MmtxyMv8Wz6Cmx7dgXc4pHUprQSuqPkfUS&gsessionid=O7j8rnuhRbH3tU6c-PmpDD_7-EgqvEkQ7UxGPVQ7E1W_bxZi0Ftw5w",
    "date": "2026-12-26",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798212349920-1",
    "slug": "celebrities-open-up-about-remarriage-plans-kpopmap",
    "title": "Celebrities Open Up About Remarriage Plans - Kpopmap",
    "summary": "Seo In-young, Kim Sae-rom, and Oh Yoon-a discuss remarriage. and plans to marry next year. three Korean actor couples reportedly getting married in late 2026. ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESogEBxCJF11ir9K2YAUf_rI1YGb6uKvHoOr25WuwLcBM_nT_n-Yx1dm_iDggRaNhZXzV6KigYwa__FuJHK4jkuR1XlkcngpLrP7l2g2Tgov7xtcBaCixOKtzhnwufrcwommu32RI1IokhYomVocqSY54U9vQiLeoWyzD9kyLY8sjL27jQeqdabhmnntYWaDbDJxAVrOyBLh9pTx6OFHIFvxgVX7M&gsessionid=wJv0igAt-bfJJwbip07dSHycmJ0XmwJhg9fJ8zgCsHvsmv4Vd8KLKg",
    "date": "2026-12-25",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798212352155-2",
    "slug": "impact-of-zhou-yes-absence-on-drama-event-gossip-level",
    "title": "Impact of Zhou Ye's absence on drama event gossip level",
    "summary": "Honestly it's nothing, the gossip level dropped sooo much at this event since Zhou Ye isn't here ‍♀️ ‍",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAEShQEBxCJF1yj8P16o0WSv_aXDpH3YaBQIsC_Dbm-pTPhLd4_v0v6Nc-8vQr9sqBaE_ELXcq9ia6WxXoSEfir0Ht3IraqS1zZDs1Dh3-tHRJSJPMc5_KqpwkeEcbXaPCU3FmKIpRYDCFSa6c2rq7nfV8dWJIYilMjUoBbIoV9b_kYjjcugoAdQ&gsessionid=wJv0igAt-bfJJwbip07dSHycmJ0XmwJhg9fJ8zgCsHvsmv4Vd8KLKg",
    "date": "2026-12-25",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798212352985-3",
    "slug": "rapper-yang-hong-won-angered-as",
    "title": "Rapper Yang Hong-won Angered as ...",
    "summary": "Rapper Yang Hong-won Angered as 50000 Followers Leave After Adultery Scandal and Divorce His social media followers dropped from about 610000 to 565.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESkwEBxCJF19jrQeOA2cYaKSyJdWreRzZ5EvdWunhBupVePOPAspdN-_o0u8GYtL-CXRXGa3ycXkiCoddO4ffnFxmvfGUfvvw2K3Jq-REAPXdjnbNwQ6dYLA1IvBMSdXAjQq15WcJ8MkB_ugsjMsdpmcTi1J7OlZL-RGTI2fdpwmYcqoeFNyc2QK9K9eU6BwYa8_fXFf0&gsessionid=wJv0igAt-bfJJwbip07dSHycmJ0XmwJhg9fJ8zgCsHvsmv4Vd8KLKg",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798212354923-4",
    "slug": "2027-disney-kdrama-lineup-teaser-cant-wait-spoiler",
    "title": "2027 Disney+ kdrama lineup teaser ✨🥰 Can't wait! | Spoiler",
    "summary": "The video is a fast-paced promotional montage titled 'K DRAMAS IN NOVEMBER 2026' showcasing upcoming Korean drama releases. ... The visuals feature actors in ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAES0QEBxCJF13lDOdLRAIoPOVF6nLNPeasaym0X-17AcuXHfFSlwrITGT9k8gVbjjfbpOyfbeBGLGDnA27vcYJDfazjLEvVga24hSscQ8G0G2Gu9DskyS5I-i-BE9mx9PS-r84v1QhS9T64qCqnmi4ueHHa8lgJtOopF5PG3EXv_zGYHsieJjo_sZJ9i5NwK9FcoNBo-jYa639q0sobHvmMDTDVsKyOEmAT9kqQbZSxvPY3KMBnyp8aNqFNVjBnguFXmPbGGhRw41l6EPVKfkqdcn8G1Q&gsessionid=BD60fE4K1EmrmbMoSWpUZqvCFgnlUPmoGSpHsNJBFN0s0rgqy96pRw",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798212357820-5",
    "slug": "2027-disney-hulu-korean-content-line-up-includes-first",
    "title": "2027 Disney+ Hulu Korean Content Line-up - Includes first ...",
    "summary": "2027 Disney+ Hulu Korean Content Line-up - Includes first look at 'The Koreans' (A remake of FX's The Americans that follows North Korean spies in South Korea).",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESowEBxCJF1zI9jfOgbEJeS_ogyg3TWn-qFfqhgNjIC6QFe4h8liJJgnU1HG1bstHhHkM2KgC4ZsmMjiYMdAWPWNRwrBou1vRnVWyIbFMTBPkqaVTJG6loibeqXL0BhI-kv3Fm6Mt97p3wTIE8tQxytvrJ__8sR0-hyyAsSoqeS83EYUkjAXGo-_xMpLvj4b_Bbn0MUKXVgy8M_bD85EINtum56O0H&gsessionid=BD60fE4K1EmrmbMoSWpUZqvCFgnlUPmoGSpHsNJBFN0s0rgqy96pRw",
    "date": "2026-12-25",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798212358216-6",
    "slug": "kdrama-buddies-on-reels",
    "title": "KDrama Buddies on Reels",
    "summary": "Top 6 Upcoming December 2026 K-Dramas on Netflix and Disney+. The video is a promotional compilation advertising the 'Top 6 Dramas' coming in December 2026 ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESfwHEIkXXybZYlK7hqFLNMZbjfiBDzqXyTpXluVLMMTmkzpXYwEa0FzoMuT8Y8kgtj0Zwn3s_Fub4CEwqN15Lf-I221B01CAHQeKlpeMUKxMmwW0Nqjv1cIuG9SHTn49wvI7RW7lky8yLtJQKBTYnKZaLxUajXDavyF-EdlFuqEo&gsessionid=BD60fE4K1EmrmbMoSWpUZqvCFgnlUPmoGSpHsNJBFN0s0rgqy96pRw",
    "date": "2026-12-25",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798125720725-1",
    "slug": "korean-actors-who-were-horrible-actors-nana",
    "title": "Korean Actors Who Were Horrible Actors😭 #nana ...",
    "summary": "' Han So-hee appears in a black top; text says she was hated for 'Old photos of ther smoking And with tattoos.' Cha Eun-woo smiles in a blue blazer; text says ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61566897934418/posts/korean-actors-who-were-horrible-actors-nana-leedahee-jisoo-rowoon-kimyoungdae/122273542664563264/",
    "date": "2026-12-24",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798125721113-2",
    "slug": "abbvie-news-center-news-press-releases-and-stories",
    "title": "AbbVie News Center | News, Press Releases & Stories",
    "summary": "Explore the latest AbbVie news, press releases, company announcements, and stories highlighting how we are advancing science and making a remarkable impact.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "news.abbvie.com",
    "sourceUrl": "https://news.abbvie.com/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798125721290-3",
    "slug": "10-best-korean-series-on-netflix-and-disney-in-2026-must",
    "title": "10 Best Korean Series on Netflix & Disney+ in 2026 (Must- ...",
    "summary": "Looking for the best Korean series on Netflix, Disney+, and Hulu in 2026? This list covers 10 must-watch Korean shows worth adding to your watchlist—from ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=ytm0oIoW0bE",
    "date": "2026-12-24",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798125721909-4",
    "slug": "lee-byung-huns-the-koreans-gets-first-look-from",
    "title": "Lee Byung-hun's 'The Koreans' Gets First Look From ...",
    "summary": "Lee Byung-hun's 'The Americans' reimagining 'The Koreans' and Park Seo-joon's 'Born Guilty' get first looks in Disney+ and Hulu's 2027 Korean sizzle.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESmwEBxCJF13Z747P7egXbHAmnC0tKOM4EI9XmlN79dppR2bOzD52gUR9cb04ttNYvObWA8C2KzbeESoUjMEoDYIjSUU3_PqS2L9P7HNS0nsfG9Zmb5eLi9x18reOFwyKqRFljsxdWQ1gjQFtc5k3KkkqazXsPBHGfr9OfYcrLOeMekhoK5fkP63P0vHpc7ab6ZOreAyDa4f9_Yyk6Sg&gsessionid=WtUzxjDv7NBWkQ7-pq49mqzMY5xk0KCwxozzbrqE7lB9cedjAr5AoA",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798125722033-5",
    "slug": "watch-disney-previews-2027-k-drama-lineup",
    "title": "Watch: Disney+ Previews 2027 K-Drama Lineup",
    "summary": "Watch: Disney+ Previews 2027 K-Drama Lineup · “Portraits of Delusion” · “The Miracles of the Namiya General Store” · “CODE” · “Born Guilty” · “A Man's Man” · “The ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESkQEBxCJF15-O19zD06gxzhfiQg9sAhkOj1o8bAWA2NhgN-vDdYcft8aF25FPdSKW6TcO3Dg1Toe7w1npPHRwwcrLV5jgbCrsYlMtuJ8_R64aSSxS3IwE0Zk92y8EM5GwDHrCIiXRPb-eGAEkCtX3552umoXoy9SJGw5xGlFL47Nbuq0JGPvQgc9emDIV14AbfjaZ&gsessionid=WtUzxjDv7NBWkQ7-pq49mqzMY5xk0KCwxozzbrqE7lB9cedjAr5AoA",
    "date": "1 day ago",
    "image": "https://0.soompi.io/wp-content/uploads/2026/12/23143130/disney-1-.png",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798125722360-6",
    "slug": "tantara-part-3-trailer-netflix-eng-sub",
    "title": "Tantara | Part 3 Trailer | Netflix [ENG SUB]",
    "summary": "TOP 12 Upcoming Kdramas | JANUARY 2026 Watch with Trailers!❤️ NEW K-DRAMAS NETFLIX, DISNEY+ & MORE. K-popdrama. New. 24K views · 3:36 · Go to channel ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESaQHEIkXXGKVcXYsiDl16FrsG8FJM4GA-w6HcoY5djq8uTHsNIsSJi3VZMaQtZNPZ-t9eZ_ha0oiw2vUT6P9PRA8S4ToNd-b9THUfwsPoocH-XXh4OikY8fY-Q2d5nT51flLJvqKB15jVpg&gsessionid=WtUzxjDv7NBWkQ7-pq49mqzMY5xk0KCwxozzbrqE7lB9cedjAr5AoA",
    "date": "2026-12-24",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798039656392-1",
    "slug": "kim-u-seok-and-kang-na-eon-break-up-kpopmap",
    "title": "Kim U-seok and Kang Na-eon Break Up - Kpopmap",
    "summary": "Kim U-seok and Kang Na-eon Break Up. The stars ended their public relationship after two years. Both agencies stated they decided to remain good colleagues.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESmwEBxCJF1ysSNPF0dIusEDUUL-5lxXWZvxt09g3wi4enBVKSotOgeRqENM1qVF9aAET3UQmo3zzsSY5aD7Sxg_xE7Wrh9WQQK1sZZTquGLBacxJipuLzWhDxXg-cJk27kj18YosdvWBdY0rZZG024aZbRaz6abAe_ggi9h6l1UANyOjE5RipQffKb3HkfYGgEfevIn0iP1narGkHyA&gsessionid=h_bqNEq9AvjdwjMnVJJY05ji3On7O_3kEcHZ66F0I6wj8mHiUPxyBg",
    "date": "2026-12-23",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798039658990-2",
    "slug": "abc-news",
    "title": "ABC News",
    "summary": "NEW DOCUSERIES 'SURVIVING A SCANDAL' GOES BEHIND THE HEADLINES OF AMERICA'S MOST SCANDALOUS LIVES · ABC News Studios* The new docuseries “Surviving a Scandal ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESXwHEIkXXahk9SzTZSDNj9PWiNhvo8IFxOU0C-3Npthmeljaf-yA1pVIpECJjaZN1wue15MJn2rvYjz6y2Ya3iQ9pynRKwLK9wN7eLL-bYp7nthZdsS0wKdOxjef_flQ2&gsessionid=h_bqNEq9AvjdwjMnVJJY05ji3On7O_3kEcHZ66F0I6wj8mHiUPxyBg",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798039659472-3",
    "slug": "new-to-k-dramas-what-to-watch-on-disney-and-hulu",
    "title": "New To K-Dramas? What To Watch On Disney+ & Hulu",
    "summary": "Find Korean dramas to watch on Disney+ and Hulu, preview the 2027 Korean slate, and learn how to watch with English subtitles or dubbing.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAEScgHEIkXXVli5oIY_ppBUcqtCKqpzylN7aSa-uUWpngCTIdc8l4NmBSoiJguyEqbLznjjD1Juf9LNLNLxLRBWviL2CbYnrl8gw26-0AZDl40eBUyXIA-9yVtpd3lMCJXyqC7M4Gxd6q6qjZksIxfUE-_ozg&gsessionid=h_bqNEq9AvjdwjMnVJJY05ji3On7O_3kEcHZ66F0I6wj8mHiUPxyBg",
    "date": "2 days ago",
    "image": "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/FA685C3DB5498611E968A3BC60D42DACB07E31D740522DA32AD92DCA50B26357/scale?format=webp&amp;width=1200",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1798039662263-4",
    "slug": "2027-disney-hulu-korean-content-line-up",
    "title": "2027 Disney+ Hulu Korean Content Line-up",
    "summary": "A 2027 lineup that'll have you hooked. All these stories, only on Disney+ Hulu! ▻ SUBSCRIBE to the channel to get notified when new Disney+ videos are ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=oNHV0jcMLvI",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798039663115-5",
    "slug": "disney-plus-revealed-upcoming-kdramas-slate-for-2027",
    "title": "Disney Plus Revealed Upcoming Kdramas Slate For 2027 🔥",
    "summary": "on December 22, 2026. 2026 K-drama release dates, K-Dramas featured: - Gift - The Sacred Jewel - The Second Signal - Tantara - Your Ground - Family Matters ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DhQErmtxbVL/",
    "date": "13 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1798039663497-6",
    "slug": "new-k-dramas-coming-to-disney-and-hulu-in-2027-parade",
    "title": "New K-Dramas Coming to Disney+ and Hulu in 2027 - Parade",
    "summary": "Discover the new Korean dramas coming to Disney+ and Hulu in 2027, including premiere dates, casts and plots featuring some of Korea's biggest stars.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "parade.com",
    "sourceUrl": "https://parade.com/tv/disney-plus-hulu-korean-dramas-2027",
    "date": "13 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797953421793-1",
    "slug": "lee-jin-wook-speaks-on-love-and-breakups-kpopmap",
    "title": "Lee Jin-wook Speaks on Love and Breakups - Kpopmap",
    "summary": "The video is a split-screen social media edit centered on a fictional news report about K-pop singer/actress IU and actor Lee Jong Suk. The top half shows black ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESoAEBxCJF11c9R8EY6ZFYq7JwXwzkHTKo_p9kmJZ3r2jlQR1GL9TsIvHPjWc4Odz1yN9puQ042E-pwSCofJQwdN--01lLyS-mw_1fOkDEBbi6xRjOavBGDCmx9ItKVAg9JIbMpOtdFib-lw9-HMCKQ1eYJhGYZHK_lpmSkxSeDTfEoWfnAOyYphEJJkExLSl195cJG6eKHEsLyZbUV-79GQoC&gsessionid=FNIHXuJ_LfbhrlMBfgOtrqLyePW0nDpxaBI-gafZL-EdPpWLBTLshw",
    "date": "2026-12-22",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797953421949-2",
    "slug": "iu-entertainer",
    "title": "IU (entertainer)",
    "summary": "Lee Ji-eun (Korean: 이지은 ; born May 16, 1993), also known by her stage name IU (아이유 ), is a South Korean singer-songwriter and actress.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESbAHEIkXXb1FgHwC4whzmk0QDxCzijJyjZSDbK3aLGszgEV0SY1aAhqc3brmrdUtRYOSgJAqdmNylO2TI8Z7rVE5a6_1Z1U2rnIdc5ATA5hep0BdLCLaD5-ZKLpCZVB_wX8qivPmas8zLRwstSw&gsessionid=FNIHXuJ_LfbhrlMBfgOtrqLyePW0nDpxaBI-gafZL-EdPpWLBTLshw",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797953422062-3",
    "slug": "gaja-k-drama-fans-look-the-2027-lineup-of",
    "title": "GAJA, K-DRAMA FANS! 🎥🤭 LOOK: The 2027 lineup of ...",
    "summary": "This post announces the cast lineup for two new Disney+ original Korean drama series, \"Unmasked: #KimHyun\" and \"Hyper Knife: #Seol Kyung Gu,\" scheduled for ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/gmanews/posts/gaja-k-drama-fans-look-the-2027-lineup-of-korean-dramas-to-be-released-on-disney/1846776860827296/",
    "date": "4 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797953422335-4",
    "slug": "consider-this-your-2027-k-drama-watchlist-starter-pack",
    "title": "Consider this your 2027 K-drama watchlist starter pack. 👀✨ ...",
    "summary": "Title: Merry Berry Love (2026) Drama Number of Episodes: 10 Platform: Disney+. Disney+ has 6 new Korean dramas lined up for 2027, Premiere: October 7, 2026 ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DhO4ICiI9vK/",
    "date": "13 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797953422762-5",
    "slug": "2027-korean-title-line-up-sizzle-disney-singapore",
    "title": "2027 Korean Title Line-up Sizzle | Disney+ Singapore",
    "summary": "Streaming soon on #DisneyPlusSG. K-Dramas Coming in 2027! Netflix BURIED These Korean Series... K-Drama Couples of 2026 We're STILL Not Over!",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=wNHc3Mhjo6g",
    "date": "13 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797953423522-6",
    "slug": "disney-has-unveiled-its-lineup-of-south-korean",
    "title": "Disney+ has unveiled its lineup of South Korean ...",
    "summary": "Disney+ has revealed major updates to its upcoming Korean entertainment lineup, including 'Moving 2,' 'The Koreans,' and several new dramas and variety shows ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESZgHEIkXXCa77mKBlpLG9e9sxVqHWmPWXoi_ubRGvoBbSdMt8oOgO3BDIjKDGtE2_nEsv_K5nTEnfOin4bCjs0xu10_a2C_--Y4-NECQKMYsFkdr8oBzJypON5pouoe6txb2vlWIqhA&gsessionid=lmKbZGVpCqoinBYSVYqzlzy5YsHKqSsEM35hFP0EenqIRFfftzAhVw",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797874198429-1",
    "slug": "2027-is-going-to-be-another-exciting-year-for-k-drama",
    "title": "\"2027 is going to be another exciting year for K-drama ...",
    "summary": "This is a fast-paced promotional video announcing '12 NEW K- DRAMAS TO WATCH THIS OCTOBER 2026!' The narrator lists upcoming series while visuals cycle through ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100069035994897/videos/2027-is-going-to-be-another-exciting-year-for-k-drama-lovers-upcoming-spoiler-kd/1695924618783428/",
    "date": "2026-12-21",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797874200542-2",
    "slug": "best-korean-dramas-to-watch-on-netflix-disney",
    "title": "Best Korean Dramas To Watch on Netflix, Disney+",
    "summary": "Top 10 Most Trending Korean Dramas December 2026 | Best Korean Dramas To Watch on Netflix, Disney+",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=a12Ci5J20a8",
    "date": "2026-12-21",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797874200979-3",
    "slug": "2027-lineup-kdrama-list-gagan-explain",
    "title": "2027 lineup Kdrama list. | Gagan Explain",
    "summary": "Titles shown include 'Between Steps' (5 October, Hulu/Disney+), 'Kidnap Game' (6 October, Viu/Disney+), 'Merry Berry Love' (7 October, Disney+), 'Take Charge ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESlgEBxCJF1_kSBsVgVqkDP4V3QWxEGLMCLXtAUMpHfgU5RCaMvyFnYEAA4yTdX3r6JkBst5zPrjdwAVJrycfhZN0q66ZzHzfy4NmYo6qsXblMt6O5XZbUykvYns6_ng60qGqbZXUAw_6JS5WyaD3_QGvJsR1Xdis9GtorI72zIA-iQBDq7pBFHfF5mcHSWdvBUFXP4mPlTpg&gsessionid=QCSXOCwT-dhaL6pms1ELHDigplcXskBcw2GdMDjFogp_geLRGoDl9w",
    "date": "2026-12-21",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797874201957-4",
    "slug": "one-drama-per-month-jan-can-this-love",
    "title": "one drama per month 🇰🇷✨ Jan · Can This Love ...",
    "summary": "2026 in K-dramas: one drama per month ✨ Jan · Can This Love Be Translated? — Netflix Feb · In Your Radiant Season — Disney Plus Mar · Boyfriend on ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESaQHEIkXXPlwo00F__pzvzFKb3iVBhyI7oyw03SxtfESnqVkOTB8zKt6Cy_35gXjB9GtFUNtLKyMrxXz7vfbSIZYhBQVPnbC3B2YwMSobuv2qVApcjXz_CkRST-wpknKqPJ5yK7w1KqII0w&gsessionid=QCSXOCwT-dhaL6pms1ELHDigplcXskBcw2GdMDjFogp_geLRGoDl9w",
    "date": "2026-12-21",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797874202297-5",
    "slug": "most-anticipated-k-dramas-coming-in-2027",
    "title": "Most ANTICIPATED K-Dramas Coming in 2027! ...",
    "summary": "rounded up 15 upcoming K-dramas confirmed for 2027, Netflix, Disney+, SBS, JTBC, and TVING are bringing some impressive projects to the screen,",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESaQHEIkXXd_w8G3OmcYHJBFLyvfIpqs0VSqu--XWNnKd6C6QgC_wtEjXZnRasYJbnk11FEOUyS0KhgZRn98uP9Ak4g57w4OG9yXS5PmVl6ylPzzaZ-EWy82fIaCkF6pdTYOJMZZNS18puuQ&gsessionid=QCSXOCwT-dhaL6pms1ELHDigplcXskBcw2GdMDjFogp_geLRGoDl9w",
    "date": "2026-12-21",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797874202959-6",
    "slug": "dracula-meets-dorian-gray-in-disneys-upcoming-korean",
    "title": "Dracula Meets Dorian Gray In Disney+'s Upcoming Korean ...",
    "summary": "Among Disney+'s upcoming 2027 releases is a new South Korean TV show that is a combination of Dracula and Dorian Gray, with horror and romance.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESjQEBxCJF13ipn_zMnDu6h76VyhGEO9hK0oQE1QMGn9Se_IM53j6hOu3xgYS4va4Ru-c99FXB4vmM7CBQgl-MlwzsVuawxe-rUjtYFLH-_7xIERS19lXSBGb067yMSoUmKkPNKHX5Ou2DPgtHMkiJqlJMeLxdtSV3JLiF_jPSB6fPZ2pdw1kshQd5VOwvbAs&gsessionid=QCSXOCwT-dhaL6pms1ELHDigplcXskBcw2GdMDjFogp_geLRGoDl9w",
    "date": "23 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797775262312-1",
    "slug": "cha-eun-woo-and-kim-soo-hyun-two-controversies-that",
    "title": "Cha Eun-woo & Kim Soo-hyun: Two Controversies That ...",
    "summary": "Cha Eun-woo & Kim Soo-hyun: Two Controversies That Shook Korean Entertainment Cha Eun-woo faced scrutiny over a reported 20 billion won tax issue and later ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/mikesungkr/videos/cha-eun-woo-kim-soo-hyun-two-controversies-that-shook-korean-entertainment-cha-e/2060503075306637/",
    "date": "2026-12-20",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797775263715-2",
    "slug": "cha-eun-woo-and-kim-soo-hyun-two-controversies-that",
    "title": "Cha Eun-woo & Kim Soo-hyun: Two Controversies That ...",
    "summary": "Cha Eun-woo & Kim Soo-hyun: Two Controversies That Shook Korean Entertainment Cha Eun-woo faced scrutiny over a reported 20 billion won tax issue and later ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/mikesungkr/videos/cha-eun-woo-kim-soo-hyun-two-controversies-that-shook-korean-entertainment-cha-e/1007677462168993/",
    "date": "2026-12-20",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797775264680-3",
    "slug": "korean-actress-agency-addresses-marriage-rumors-with",
    "title": "Korean Actress' Agency Addresses Marriage Rumors With ...",
    "summary": "This is a fast-paced social media compilation titled 'Korean Celebrities And Their Rumoured Girlfriends,' set to an upbeat instrumental hip-hop track.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESvQEBxCJF13FRcPS8qS48SWXyuR8dIG990GwJarwi9fZzIm9Awr-4tReL7EBMcivG17jVl7ScTYIcGQ8Q16tWzXBlXK2TrkUwJHjAMcQP4IUtmy480JXxQM32PStxqzjYuaajXfOcQV563sqlJgWiBv75bL9cnCTm_T2o8qOE5fOFubBpbRaFU-juctSxI7TagkdqzXW_955pWin7o5hSg_Axy5NIHQp02nbQjkTomlTalbQfhcqtPO_KOKspCFM&gsessionid=A52wZgs9VtOeoUA9aXzI3_9uR5eHc2kflKNIFRz4m8aaRjIjmHj0OQ",
    "date": "2026-12-20",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797775265069-4",
    "slug": "lee-chang-dongs-korean-film-possible-love-made",
    "title": "lee chang-dong's korean film \"possible love\" made ...",
    "summary": "\"possible love,\" the netflix film by director lee chang-dong, won 2 of them: best actress for jeon do-yeon, and best screenplay, shared by lee and writer oh ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESZgHEIkXXxRAloiwLpKeBxY-ppBxIU81WWhDbTZ0bE6QpA6vkS4pxcrs-RowmHnovhYyVajFctxFhAAhjBXwkW7j602w2JO-FcCx1TDW8KMAr6DdUWOBAzZks7u4bUYnMV2FwGyC-oQ&gsessionid=A52wZgs9VtOeoUA9aXzI3_9uR5eHc2kflKNIFRz4m8aaRjIjmHj0OQ",
    "date": "2026-12-20",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797775265558-5",
    "slug": "sung-joon",
    "title": "Sung Joon",
    "summary": "Bang Sung-joon (born July 10, 1990), credited mononymously as Sung Joon, is a South Korean actor and model. He became best known for his leading roles in ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESZQHEIkXXXkj6KUZ96Etc99mi5DmL2gKS3bYSNzTPP5kgBI68nCqbeBxZd12lJwU55ZZKYgT1GTVXLGV9KOWIkZwfWvuhVGLALvREW5NWuIXkJSZ5Pk7mtdoJNycfTV6TgU6PBieH&gsessionid=A52wZgs9VtOeoUA9aXzI3_9uR5eHc2kflKNIFRz4m8aaRjIjmHj0OQ",
    "date": "5 days ago",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Sung_Joon_%28%EC%84%B1%EC%A4%80%29_at_the_SBS%E2%80%99s_series_%22The_Fiery_Priest_season_2%22_Production_Presentation_on_8_November_2024.png/1280px-Sung_Joon_%28%EC%84%B1%EC%A4%80%29_at_the_SBS%E2%80%99s_series_%22The_Fiery_Priest_season_2%22_Production_Presentation_on_8_November_2024.png?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797775265909-6",
    "slug": "the-best-10-netflix-kdrama-and-cdrama-of-2026",
    "title": "The best 10 Netflix kdrama and cdrama of 2026??",
    "summary": "It then cycles through ten title cards with poster art: 'Undercover Miss Hong (2026)', 'The Art of Sarah (2026)', 'Notes From the Last Show (2026)', 'If Wishes ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/love.kdrama/posts/1804073704615971/",
    "date": "2026-12-20",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797688042341-1",
    "slug": "kim-u-seok-and-kang-na-eon-break-up",
    "title": "Kim U-seok and Kang Na-eon Break Up",
    "summary": "Kim U-seok and Kang Na-eon Break Up. The stars ended their public relationship after two years. Both agencies stated they decided to remain good colleagues.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/kim-u-seok-and-kang-na-eon-break-up/1208493645460663/",
    "date": "2026-12-19",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797688044110-2",
    "slug": "korean-actor-tried-to-set-up-two-fellow-stars-on-a-blind",
    "title": "Korean Actor Tried To Set Up Two Fellow Stars On A Blind ...",
    "summary": "Reports claimed he refused physical contact scenes due to pressure from then-girlfriend actress Seo Ye-ji, evidenced by leaked text messages where she ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESuwEBxCJF10i_HfzrbafkR_CrIPtB2q_R5rzxm8z7P3l6dJ9eprb6AofrQ4OOMAdvuFeVcwRWYjPpNZM5ZchuWnTnaxQLTnZK75JtjPMOwzmAioKnXRz4j1wP2j1U_AQJskS-JU8vbii1nHlfK_99MEAmly95vYy9KnysC1CLYn0jNQavnIwFOsaZhLKzBtbPSBSjp7n5oOnNMv1PiQIZv0mJLRjoY3UTJd-ZFFF1shI92hVVVj2neq6urz7s&gsessionid=qAwZolH6ceRJHi6ZpTRkaIYApYQfbqowmiKLJFdQaKzfERP420rSNA",
    "date": "2026-12-19",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797688044370-3",
    "slug": "sunwoo-yong-yeo-confesses-she-has-never-kissed-anyone",
    "title": "Sunwoo Yong-yeo Confesses She Has Never Kissed Anyone",
    "summary": "The 82-year-old actor confessed she has never kissed anyone. When staff doubted her, she declared herself a lip virgin. premarital pregnancy.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESrQEBxCJF1zdfXIj4fDP3DUPAWlr503g5TM8ozb1yViV7uirIVuffX-MtsoF-sEQ54f30IYXaXqSUkSKprJ2TULlon3mPKHT5-QmStgc424iuhBMW5E7ccrhq6Ml64dPviG-OII1ox4o4S1EkheaOqjy_fK5XyhIi-dWVfx3jWaOQ5AHnbQ1fBdwUNy-nJWsbTiS_aQn0A0jHZfgJn63iopL03HNZ_jFYQfM9TaV7-w&gsessionid=qAwZolH6ceRJHi6ZpTRkaIYApYQfbqowmiKLJFdQaKzfERP420rSNA",
    "date": "2026-12-19",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797688045455-4",
    "slug": "karina-and-lee-jae-wooks-dating-car-surprised-everyone",
    "title": "Karina and Lee Jae-wook's Dating Car Surprised Everyone ...",
    "summary": "Karina and Lee Jae-wook's Dating Car Surprised Everyone A recent post is bringing back the 2024 dating news of aespa's Karina and actor Lee Jae-wook.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESaQHEIkXXwh2PaZrf7fWIcv7BZxoOUsm8qN0GKyg8dpILAgC9l1QgJsWUjKEzvfuKY4CSZnALZBF_cYwSVKN0TI3_MwfyNCfGHzq4LMNgKX-3H3_jqOW-uMTmEwSQG6Jv28xxhw-nMuIwCw&gsessionid=qAwZolH6ceRJHi6ZpTRkaIYApYQfbqowmiKLJFdQaKzfERP420rSNA",
    "date": "2026-12-19",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797688045799-5",
    "slug": "17-years-apart-kim-go-eun-and-shin-hakyuns-love",
    "title": "17 years apart —KIM GO EUN & SHIN HAKYUN's LOVE ...",
    "summary": "The video is a short informational clip about the former relationship between South Korean actress Kim Go Eun and actor Shin Ha Kyun.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESzwEBxCJF19EwTY7z5HrDR5yCb4tpdwQc6fumwbGmCvMhfu-mHVd2SSpBQxtZQcsZNRQImZiAGS0aZQAl3lWPaTbbK3QQQrxnwnYn3i4Q7O5VqkHukPU4Y0Ky11RYopEZvIL_k58FP6HutDn0_0KsqBUbHalVYiMcuXgh5BVS749b0ehmvqdYTtXy-7xY1GVwtFOGTtTF2JIKpgB8UleOrE-ss9eCBGDqQTM57OaXV7ICiNJTQy_saVABI4dRxCa3QpeoPUVnVn0la0UUnIMGc3k&gsessionid=qAwZolH6ceRJHi6ZpTRkaIYApYQfbqowmiKLJFdQaKzfERP420rSNA",
    "date": "2026-12-19",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797688045898-6",
    "slug": "what-was-your-favorite-disney-k-drama-of-2026",
    "title": "What was your favorite Disney+ K-drama of 2026?",
    "summary": "The new Korean dramas on Disney+ in 2026 include \"The Husband\" starring Namkoong Min, which premiered on July 4, 2026, and \"The Remarried Empress\" starring Shin ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/netflixkdrama/posts/1670173201520427/",
    "date": "2026-12-19",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797604712541-1",
    "slug": "httpslbmirrordailynewsstory94846",
    "title": "https://lb.mirrordaily.news/story/94846",
    "summary": "2 days ago",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "lb.mirrordaily.news",
    "sourceUrl": "https://lb.mirrordaily.news/story/94846",
    "date": "2026-12-18",
    "image": "https://statics-prod.mirrordaily.news/images/4a1cbf12-3a54-46cd-8c1c-2e9e58a39899.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797604714266-2",
    "slug": "13-best-k-dramas-of-2026-ranked-and-where-to-watch",
    "title": "13 Best K-Dramas of 2026, Ranked (and Where to Watch)",
    "summary": "Discover the 13 best K-dramas of 2026, from 'Perfect Crown' to '100 Days of Deception,' including cast details and where to stream each series.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "parade.com",
    "sourceUrl": "https://parade.com/tv/best-korean-dramas-2026",
    "date": "15 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797604714409-3",
    "slug": "kdrama-netflix-2026-release-date",
    "title": "Kdrama Netflix 2026 Release Date",
    "summary": "Get a look at the most anticipated K-dramas set to premiere on Netflix in 2026. See what's coming, including the thriller 'The Blue Road' starring Son Suk-ku ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/kdrama-netflix-2026-release-date",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797604715241-4",
    "slug": "they-thought-it-was-just-a-simple-card-game-oh-how-wrong",
    "title": "They thought it was just a simple card game... Oh, how wrong ...",
    "summary": "The post announces the series is set to premiere on December 18th on Disney+. Korean drama '파이널 피스' (The Final Piece), set for release August 26, 2026.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESrQEBxCJF15-EhdqAoaA4l9TZIvqqlcKMKcAdDAq0wdaiE45If3mmJZWmW8Z50C6-b-3IKwNrdqAufO3Za4sGNx4OOf5bm1XD-zw3bKNoFokWohGLeOiked8gqrXdIHjrRbpFrQvnRSWyeQBpAfehjogs7TAgoIg38R06XE74W5Vr0GsakzaY24nZsmTgTu3MVE9w2ilvmEh7tgjF6OoslHnJUNSqdU-_vqr03fkGvw&gsessionid=TpcPbIuZ3yogXZcpvDAl8ZI2ZwERpwYu0IvK9ulzKoPpnYvwdIjeiA",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797604717016-5",
    "slug": "8-new-k-dramas-in-november-2026-to-add-to-your",
    "title": "8 New K-Dramas In November 2026 To Add To Your ...",
    "summary": "The Remarried Empress. Premiere Date: November 4, 2026 Network: Disney+ Schedule: TBA Genre: Fantasy, Romance Cast: Shin Min-Ah, Ju Ji-Hoon, Lee Jong-Suk, Lee",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESdAHEIkXX2fGZKAb6uGnQWeiwRtSMXAsBQUn2e4npYa9awOR8-idrxQmliO6xHi5bN0eqUySs5261bTxKsK-vxUqsNdlvNwVgkUWlBs3u9sNlyb6cVQGbx8nkM8c9mQma-DQQgNdjijk8QHPgh0x8vj-Ek0xR&gsessionid=TpcPbIuZ3yogXZcpvDAl8ZI2ZwERpwYu0IvK9ulzKoPpnYvwdIjeiA",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797604717238-6",
    "slug": "top-10-on-disney-in-south-korea-on-december-18-2026",
    "title": "TOP 10 on Disney+ in South Korea on December 18, 2026",
    "summary": "The most popular movies and TV shows on Disney+ in South Korea. 1. – Avengers: Endgame 34 d 2. – The Fantastic 4: First Steps 23 d 3. – Thunderbolts* 33 d 4. + ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESeQHEIkXX1IT4Yf-f7W2wDxpQqDXWQF2HP6BHrpzMeDProjWA5t7dq3-MmID92Goh7tD_4HzS-vgfWAYn-wrOewneznWcwd1aoOfEyuLuNYum48ntuLErws4uo6--SyBVT3MSSz30-ibJXhCCeoMRgv9Atu73FdxHzw8&gsessionid=TpcPbIuZ3yogXZcpvDAl8ZI2ZwERpwYu0IvK9ulzKoPpnYvwdIjeiA",
    "date": "2 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797518983994-1",
    "slug": "korean-actress-agency-addresses-marriage-rumors-with-k-pop-star",
    "title": "Korean Actress' Agency Addresses Marriage Rumors With K-Pop Star",
    "summary": "The recent buzz stems from an old online post that resurfaced, featuring alleged text exchanges that some fans connected to Byeon Yo-han and Kim Go- eun — ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/korean-actress-agency-addresses-marriage-rumors-with-k-pop-star/1221941007160318/",
    "date": "2026-12-17",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797518984431-2",
    "slug": "lee-sang-min-demands-truth-over-debt-claims",
    "title": "Lee Sang-min Demands Truth Over Debt Claims",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/lee-sang-min-demands-truth-over-debt-claims/2147651706117429/",
    "date": "2026-12-17",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797518985925-3",
    "slug": "karina-and-lee-jae-wooks-dating-car-surprised-everyone-a-recent-post-is",
    "title": "Karina and Lee Jae-wook's Dating Car Surprised Everyone A recent post is ...",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dg-pxTzNEpu/",
    "date": "2026-12-17",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797518986449-4",
    "slug": "i-think-were-handling-the-andteam-situation-very-poorly",
    "title": "i think we're handling the &team situation very poorly",
    "summary": "I think blaming HYBE is honestly lazy and insane because idols still have access to their phones and this was one of the biggest scandals in Korea. He likely ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kpoptrulyuncensored/comments/1ymtr6n/i_think_were_handling_the_team_situation_very/",
    "date": "2026-12-17",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797518986529-5",
    "slug": "kimseonho-is-set-to-have-a-busy-start-to-2027-with-two-upcoming-dramas",
    "title": "KimSeonHo is set to have a busy start to 2027, with two upcoming dramas ...",
    "summary": "The series is scheduled to premiere on Disney+ on January 6, 2027. The series premiered on Netflix on January 16, 2026. 2026 is THE year to get into the K- ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/love.kdrama/posts/1799833671706641/",
    "date": "2026-12-17",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797518986647-6",
    "slug": "most-anticipated-k-dramas-coming-in-2027-confirmed",
    "title": "Most ANTICIPATED K-Dramas Coming in 2027! (CONFIRMED!)",
    "summary": "Away (2020-2026) Bubble Cinema 28 Netflix Korean Drama in 2027!",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=f7OBNYON8Oc",
    "date": "2026-12-17",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797446213022-1",
    "slug": "jung-yoo-mi-sparks-marriage-rumors-with-kangta",
    "title": "Jung Yoo Mi Sparks Marriage Rumors With Kangta",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/jung-yoo-mi-sparks-marriage-rumors-with-kangta/1743616573992998/",
    "date": "2026-12-16",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797446214448-2",
    "slug": "news-maxwell-air-force-base",
    "title": "News - Maxwell Air Force Base",
    "summary": "The official website of the Maxwell Air Force Base.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "maxwell.af.mil",
    "sourceUrl": "https://www.maxwell.af.mil/News/",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797446214662-3",
    "slug": "10-k-dramas-that-broke-records-in-2026-ratings-netflix-and-disney",
    "title": "10 K-Dramas That Broke Records in 2026 (Ratings, Netflix & Disney+)",
    "summary": "Here are the 10 K-dramas that actually broke records in 2026, counted down from #10 to #1. Most Anticipated Netflix & Disney+ K-Dramas. K-Dramas on Disney+ | ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=M3ztJ00sbjw",
    "date": "2026-12-16",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797446215397-4",
    "slug": "6-new-k-dramas-you-must-watch-in-december-2026song-hye-kyo",
    "title": "6 New K-Dramas You MUST WATCH in December 2026｜Song Hye Kyo ...",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DgxAel-tqPM/",
    "date": "2026-12-16",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797446215741-5",
    "slug": "what-a-show-to-release-at-the-end-of-2026-kdrama-koreandrama",
    "title": "what a show to release at the end of 2026 #kdrama #koreandrama ...",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/awanderingsoulxo/posts/what-a-show-to-release-at-the-end-of-2026-kdrama-koreandrama-songhyekyo-gongyoo-/1830631625734110/",
    "date": "2026-12-16",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797446215866-6",
    "slug": "k-enter-shin-min-a-wins-hollywood-award-arirang-news",
    "title": "[K-Enter] Shin Min-a wins Hollywood award | Arirang News",
    "summary": "No preview available.",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/arirangtvnews/videos/k-enter-shin-min-a-wins-hollywood-award/1719678582854742/",
    "date": "2026-12-16",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797391474672-1",
    "slug": "lee-sang-min-disputes-ex-wifes-4b-won-debt-claim",
    "title": "Lee Sang-min Disputes Ex-Wife's 4B Won Debt Claim",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/lee-sang-min-disputes-ex-wifes-4b-won-debt-claim/4516038945206660/",
    "date": "2026-12-16",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797391476706-2",
    "slug": "lee-hye-youngs-debt-confession-sparks-backlash",
    "title": "Lee Hye-young's Debt Confession Sparks Backlash",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/lee-hye-youngs-debt-confession-sparks-backlash/2432131370527805/",
    "date": "2026-12-16",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797391477629-3",
    "slug": "sung-hoon-and-oh-se-young-face-breakup-crisis",
    "title": "Sung Hoon and Oh Se-young Face Breakup Crisis",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/sung-hoon-and-oh-se-young-face-breakup-crisis/1176224841575713/",
    "date": "2026-12-16",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797391478437-4",
    "slug": "her-family-went-broke-so-shes-selling-designer-bags-rumor-park",
    "title": "'Her Family Went Broke, So She's Selling Designer Bags' Rumor: Park ...",
    "summary": "Former weathercaster and broadcaster Park Eun-ji, 43, expressed anger over rumors that she was facing financial hardship and said she would pursue legal action.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "mk.co.kr",
    "sourceUrl": "https://www.mk.co.kr/en/society/12235332",
    "date": "3 hours ago",
    "image": "https://pimg.mk.co.kr/news/cms/202612/16/news-p.v1.20261216.bbd1b1eb9e894b38b064fa7fc27d7ca3_R.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797391484218-5",
    "slug": "ju-ji-hoon",
    "title": "Ju Ji-hoon",
    "summary": "Ju Ji-hoon (Korean: 주지훈 ; born May 16, 1982) is a South Korean actor and model. He first gained international recognition with his leading role in the ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ju_Ji-hoon",
    "date": "7 days ago",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Ju_Ji-hoon_in_February_2025.png/960px-Ju_Ji-hoon_in_February_2025.png?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797391484540-6",
    "slug": "10-upcoming-k-dramas-in-2027",
    "title": "10 upcoming k-dramas in 2027",
    "summary": "1. Portraits of Delusion — Kim Seon-ho + Bae Suzy reunite, Jan 6 on Disney+ 2. All of Us Are Dead Season 2 — the zombies are back, February on Netflix 3. Kin ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdrama.girlie.x/posts/2027-is-about-to-be-stacked-10-k-dramas-coming-next-year1-portraits-of-delusion-/122119935993538390/",
    "date": "2026-12-16",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797308572986-1",
    "slug": "third-gen-idol-admits-to-dating-actress-after-relationship-was",
    "title": "Third-Gen Idol Admits To Dating Actress After Relationship Was",
    "summary": "Third-Gen Idol Admits To Dating Actress After Relationship Was \"Exposed\" By Fans.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/third-gen-idol-admits-to-dating-actress-after-relationship-was-exposed-by-fans/1219548870732865/",
    "date": "2026-12-15",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797308573387-2",
    "slug": "yeo-jin-goo-from-the-nations-little-brother-to-the-youngest-male",
    "title": "\"Yeo Jin-goo 🌟🎬 From the \"Nation's Little Brother\" to the youngest male ...",
    "summary": "On November 19, 2026, South Korean actor Byeon Woo-seok melted fans' hearts in newly released winter campaign visuals for the ADERERROR Holiday Project \"Merry ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/Dg674SRlWGc/",
    "date": "2026-12-15",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797308573779-3",
    "slug": "relationship-between-song-hye-kyo-and-hyun-bin-shorts",
    "title": "Relationship between SONG HYE KYO & HYUN BIN - #shorts",
    "summary": "This video is a celebrity gossip compilation explaining why South Korean actor Hyun Bin married actress Son Ye-jin instead of former partner Song Hye-kyo.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61586541503733/videos/relationship-between-song-hye-kyo-hyun-bin-shorts-shortdrama-shortsreels-songhye/2609307379568717/",
    "date": "2026-12-15",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797308574691-4",
    "slug": "the-christian-science-monitor-daily-for-december-14-2026",
    "title": "The Christian Science Monitor Daily for December 14, 2026",
    "summary": "Welcome to a new week. Leaders and delegates from the Group of 20 nations gather today at Doral, President Donald Trump's Miami-Dade resort.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "csmonitor.com",
    "sourceUrl": "https://www.csmonitor.com/Daily/2026/20261214",
    "date": "8 hours ago",
    "image": "https://www.csmonitor.com/extension/csm_daily/design/csm_design/images/csm_daily_logo_900x600.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797308574949-5",
    "slug": "40-romance-korean-dramas-on-netflix-in-2026-full-list",
    "title": "40+ Romance Korean Dramas on Netflix,... in 2026 || FULL LIST!",
    "summary": "40+ Romance Korean dramas in 2026 || Featuring Stars #RomanceKdrama #ParkMinYoung #OurStickyLove #Jisoo. Hidden Gem K-Dramas on Disney+ | Underrated Korean ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=rz1gGaU-FSE",
    "date": "2026-12-15",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797308575758-6",
    "slug": "6-new-k-dramas-you-must-watch-in-november-2026",
    "title": "6 NEW K-Dramas You MUST Watch in November 2026! ...",
    "summary": "new releases on Netflix, Disney+ and more! NOVEMBER 2026 K-DRAMA LINEUP 📌 November 3 – The Remarried Empress. Platform: Disney+ 📌 November 9 – One-of-a-Kind ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dg7PnAlN0od/",
    "date": "2026-12-15",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797204381409-1",
    "slug": "news-us-department-of-war",
    "title": "News | U.S. Department of War",
    "summary": "The Department of War provides the military forces needed to deter war and ensure our nation's security.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "war.gov",
    "sourceUrl": "https://www.war.gov/news/",
    "date": "2 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797204381584-2",
    "slug": "my-2026-kdrama-catalog-this-year-i-started-getting-more-into",
    "title": "My 2026 Kdrama catalog🇰🇷🖤 This year I started getting more into ...",
    "summary": "Upcoming Korean Dramas November 2026, Korean Dramas 2026, New K-Dramas ... Dramas, K-Drama Recommendations, November 2026 Releases, Korean Drama Watchlist .",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/Dg3yOXbGjnR/",
    "date": "2026-12-13",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797204382321-3",
    "slug": "cant-wait-for-portraits-of-delusion-already-excited-for-2027-want",
    "title": "Can't wait for Portraits of Delusion Already excited for 2027 Want ...",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dg3vFK4sWWF/",
    "date": "2026-12-13",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797204382740-4",
    "slug": "korean-entertainments",
    "title": "Korean Entertainments",
    "summary": "Suchana Bohara, now known as HARA, left her engineering studies in Nepal during her second year to pursue her dream of becoming a K‑pop idol.",
    "category": "trending",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/popular/korean-entertainments/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797204383238-5",
    "slug": "congratulations-to-actor-ha-jung-woo-and-cha-jung-won-on-their-marriage",
    "title": "Congratulations to actor Ha Jung woo and Cha Jung won on their marriage ...",
    "summary": "No preview available.",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramachinguyaa/videos/congratulations-to-actor-ha-jung-woo-and-cha-jung-won-on-their-marriage-many-cel/2261017654476217/",
    "date": "2026-12-13",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797204384229-6",
    "slug": "byeon-woo-seok-at-ji-ye-euns-wedding-fans-cant-stop",
    "title": "BYEON WOO-SEOK AT JI YE-EUN'S WEDDING?! Fans Can't Stop ...",
    "summary": "Ji Ye-eun and Vata's wedding has become a hot topic among Korean entertainment fans! ❤️ With familiar entertainment personalities connected to the ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=HSsUIEL6raI",
    "date": "2026-12-13",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797118687873-1",
    "slug": "how-k-netizens-expect-actresses-to-sit-at-award-shows-vs-reality",
    "title": "How K-Netizens Expect Actresses to Sit at Award Shows vs Reality",
    "summary": "Kim Sae Ron is shown speaking at a podium and is identified as having been fired from 'Trolley (2022)' due to drunk driving charges. Lee Na Eun (April) is said ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/followstephanieahn/videos/how-k-netizens-expect-actresses-to-sit-at-award-shows-leehyeri-korean-relatable/1794739951633564/",
    "date": "2026-12-12",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797118689493-2",
    "slug": "korea-hyeri0609",
    "title": "#korea @hyeri_0609",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dg0N1VkI532/",
    "date": "2026-12-12",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797118689985-3",
    "slug": "the-arctic-institute-center-for-circumpolar-security-studies",
    "title": "The Arctic Institute – Center for Circumpolar Security Studies",
    "summary": "The Arctic Institute is an interdisciplinary, independent think tank dedicated to research in the many dimensions of Arctic security.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "thearcticinstitute.org",
    "sourceUrl": "https://www.thearcticinstitute.org/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797118690235-4",
    "slug": "k-dramas-on-netflix-in-2026-there-are-still-more-series-to-come-but",
    "title": "K-dramas on Netflix in 2026: there are still more series to come, but ...",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/doramasw/posts/k-dramas-on-netflix-in-2026-there-are-still-more-series-to-come-but-netflix-has-/1681112020123556/",
    "date": "2026-12-12",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797118690389-5",
    "slug": "what-k-dramas-are-coming-to-netflix-in-2026",
    "title": "What K-dramas are coming to Netflix in 2026?",
    "summary": "Public 2026 is officially the year of the K-drama! 7 must-watch series coming to Netflix, Disney+, and JTBC. including \"Bloodhounds 2\" on Netflix, \"Human X ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/netflixrecommendationsmovielist2024/posts/2611203889392985/",
    "date": "2026-12-12",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797118690566-6",
    "slug": "ten-k-dramas-that-defined-2026-from-psychological-thrillers-to",
    "title": "Ten K-dramas that defined 2026, from psychological thrillers to ...",
    "summary": "Ten K-dramas that defined 2026, 01. Teach You a Lesson (2026) 02. Bloodhounds Season 2 (2026) — fight pure brotherhood … 03. Four Hands. Two Sonatas (2026) ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DgxWg-ci8Hi/",
    "date": "2026-12-12",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797037460406-1",
    "slug": "is-it-true-that-she-once-dated-a-korean-actor",
    "title": "Is it true that she once dated a Korean actor?",
    "summary": "They broke up multiple times, notably after rumors that Hwang was dating co-star Daniel Choi during 'High Kick Through the Roof,' causing jealousy over kissing ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/2205365657/posts/10163524100290658/",
    "date": "2026-12-12",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797037460708-2",
    "slug": "ok-ja-yeon-praises-yoo-yeon-seoks-courage-in-mbc-drama-liar",
    "title": "Ok Ja-yeon Praises Yoo Yeon-seok's Courage in MBC Drama Liar",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/ok-ja-yeon-praises-yoo-yeon-seok-in-liar/1181996454208656/",
    "date": "2026-12-12",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797037461777-3",
    "slug": "park-bo-young",
    "title": "Park Bo-young",
    "summary": "Park Bo-young (Korean: 박보영 ; born February 12, 1990) is a South Korean actress. She is best known for her leading roles in the films Scandal Makers ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Park_Bo-young",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1797037461945-4",
    "slug": "the-korea-herald",
    "title": "The Korea Herald",
    "summary": "The Korea Herald is South Korea's. Backlash over chief justice impeachment. Newsmaker Shin Hyun-joon saw Hallyu begin. the scandal that shook K-pop cover",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "koreaherald.com",
    "sourceUrl": "https://www.koreaherald.com/",
    "date": "3 days ago",
    "image": "https://static.heraldcorp.com/wbazic/kh/www/image/sns.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797037464553-5",
    "slug": "if-the-genders-were-reversed-how-would-people-react-its-ivan",
    "title": "If the genders were reversed, how would people react? | It's IVAN",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/itsivanvideos/videos/rich-woman-funds-her-own-tv-series-just-to-kiss-a-young-actor-over-60-times/1872468470442326/",
    "date": "2026-12-12",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1797037465549-6",
    "slug": "soompi-soompi-instagram-photos-and-videos",
    "title": "Soompi (@soompi) • Instagram photos and videos",
    "summary": "The original K-pop community and your No. 1 source for Korean entertainment. All your favorite romance fantasy stories come to life in the world of K-dramas",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/soompi/?hl=en",
    "date": "2026-12-12",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796857227874-1",
    "slug": "where-do-you-stand-on-this-actors-ahn-hyo-seop-and-heo-nam-jun-are-facing",
    "title": "WHERE DO YOU STAND ON THIS? 👀 Actors Ahn Hyo Seop and Heo Nam Jun are facing ...",
    "summary": "Actors Ahn Hyo Seop and Heo Nam Jun are facing online backlash after viral clips from the December 6, 2026 Asia Artist Awards showed them interacting with Kim ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DgppspRlsIs/",
    "date": "2026-12-09",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796857228395-2",
    "slug": "sm-entertainment-releases-statement-regarding-recent-viral-dating-allegations",
    "title": "SM Entertainment Releases Statement Regarding Recent Viral Dating Allegations",
    "summary": "The controversy began after unverified claims circulated online suggesting that Jungkook and Winter were in a romantic relationship.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/sm-entertainment-releases-statement-regarding-recent-viral-dating-allegations/1211554928198926/",
    "date": "2026-12-09",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796857228710-3",
    "slug": "actors-withdraw-leniency-petition-for-nam-gyeong-ju-both-actors-withdrew-petitio",
    "title": "Actors Withdraw Leniency Petition For Nam Gyeong-ju. Both actors withdrew petitions submitted for Nam Gyeong-ju. They apologized following public criticism over their petitions. Yu Jun-san",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/actors-withdraw-leniency-petition-for-nam-gyeong-ju/1697607058707685/",
    "date": "2026-12-09",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796857229844-4",
    "slug": "december-2026-korean-drama-lineup-new-releases-and-premieres",
    "title": "December 2026 Korean Drama Lineup: New Releases and Premieres",
    "summary": "Tantara (Netflix) Starring: Song Hye Kyo, Gong Yoo, Lee Ha Nee, Cha Seung Won, Seolhyun and Na Moon Hee. Genre: Period, Music, Drama, Romance ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/1892495424525266/posts/2698096817298452/",
    "date": "⭐️ December 11",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796857230054-5",
    "slug": "upcoming-k-dramas-2026-release-dates-and-premiere-schedule",
    "title": "Upcoming K-dramas 2026 | Release Dates & Premiere Schedule",
    "summary": "2026 K-Drama Premieres Love in Sync Premieres July 3, 2026 Streaming: Disney+ and Viu. The Husband Premieres July 4, KBS2 Streaming: Disney+. The Apartment Job ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "koreandramainsider.com",
    "sourceUrl": "https://www.koreandramainsider.com/2026-upcoming-new-k-dramas",
    "date": "5 days ago",
    "image": "https://www.koreandramainsider.com/web/image/12273-a818fac5/premiers%20banner.webp",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796857230586-6",
    "slug": "7-2026-k-dramas-for-your-holiday-watch-lista-festive-screen-guide-to-staying-in",
    "title": "7 2026 K-dramas for your holiday watch list—a festive screen guide to staying in",
    "summary": "'The Remarried Empress' (November 2026) · 'Perfect Crown' (April 2026) · 'The Wonderfools' (May 2026) · 'The Legend of Kitchen Soldier' (May 2026) · 'Yumi's Cells 3 ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tatlerasia.com",
    "sourceUrl": "https://www.tatlerasia.com/lifestyle/entertainment/2026-k-dramas-for-your-holiday-watch-list",
    "date": "3 days ago",
    "image": "https://cdn.tatlerasia.com/tatlerasia/i/2026/12/04164518-the-remarried-empress-shin-min-a-0657bf26-c2a5-40f4-9c68-23cf2aade790_cover_1600x900.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796759912878-1",
    "slug": "popular-actresss-recent-photos-spark-controversy-following-completion-of-k-drama",
    "title": "Popular Actress's Recent Photos Spark Controversy Following Completion Of K-Drama",
    "summary": "The recent controversy surrounding Kim Soo Hyun, involving his alleged relationship with the late Kim Sae Ron, highlights the precarious nature of fame in ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/popular-actresss-recent-photos-spark-controversy-following-completion-of-k-drama/1212609374760148/",
    "date": "2026-12-08",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796759913285-2",
    "slug": "the-nations-adulterer-is-back-at-it-again-actor-ji-seung-hyun-has-reprised-his",
    "title": "THE NATION'S ADULTERER IS BACK AT IT AGAIN 🤣 Actor Ji Seung Hyun has reprised his ...",
    "summary": "'Good Partner' actor Ji Seung-Hyun apologized to viewers for the backlash of playing a cheating husband in the drama. Portraying the character of Kim Ji-Sang ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreanophiles/posts/the-nations-adulterer-is-back-at-it-again-actor-ji-seung-hyun-has-reprised-his-v/1618426490325277/",
    "date": "2026-12-08",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796759913491-3",
    "slug": "popular-soloist-reveals-shes-suing-a-k-pop-label-sparking-major-speculations",
    "title": "Popular Soloist Reveals She's Suing A K-Pop Label — Sparking Major Speculations",
    "summary": "K-Pop soloist AleXa (also known as Kim Seri) has sparked major speculation after revealing that she is suing a major K-Pop label.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/news/popular-soloist-suing-major-kpop-label-sparking-major-speculations/",
    "date": "1 day ago",
    "image": "https://image.koreaboo.com/2026/12/FD2870-17.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796759913980-4",
    "slug": "ahn-hyo-seop-loses-followers-after-kim-soo-hyun-interaction",
    "title": "Ahn Hyo-seop loses followers after Kim Soo-hyun interaction",
    "summary": "Several Korean celebrities, including Im Si-wan, Seol In- ah, Ahn Bo-hyun, and others, have reportedly unfollowed Kim Soo-hyun amid backlash from dating rumors ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61551933150668/posts/looks-like-ahn-hyo-seop-is-loosing-followers-after-his-interaction-with-kim-soo-/122347526978064438/",
    "date": "2026-12-08",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796759914184-5",
    "slug": "when-does-entertainment-journalism-cross-the-line-into-targeted-harassment",
    "title": "\"When does entertainment journalism cross the line into targeted harassment? ...",
    "summary": "When does entertainment journalism cross the line into targeted harassment? For years, outlets like @koreaboo have relied on a toxic business model: taking ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DgqGURkjV9z/",
    "date": "2026-12-08",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796759914726-6",
    "slug": "yoo-joon-sang-withdraws-petition-and-apologizes",
    "title": "Yoo Joon-sang Withdraws Petition and Apologizes",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/yoo-joon-sang-withdraws-petition-and-apologizes/1451455257142280/",
    "date": "2026-12-08",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796678345257-1",
    "slug": "individual-who-exposed-korean-stars-affair-gets-arrested",
    "title": "Individual Who Exposed Korean Star's Affair Gets Arrested",
    "summary": "A person identified as A, who exposed a Korean star's private life and raised suspicions of infidelity, has been arrested. According to a report by Sports ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/news/individual-exposed-korean-stars-affair-gets-arrested/",
    "date": "5 days ago",
    "image": "https://image.koreaboo.com/2026/02/Silhouette-FI-1.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796678346050-2",
    "slug": "k-pop-star-gina-choi-breaks-silence-on-sex-work-scandal-teases-comeback-plan",
    "title": "K-Pop Star Gina Choi Breaks Silence on Sex Work Scandal, Teases Comeback Plan",
    "summary": "More than 10 years after K-Pop singer G.NA (real name Gina Choi) was fined $2 million won over prostitution charges, she emphasized her innocence while breaking ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "eonline.com",
    "sourceUrl": "https://www.eonline.com/news/1438588/k-pop-star-gina-choi-addresses-sex-work-scandal-teases-comeback",
    "date": "4 days ago",
    "image": "https://akns-images.eonline.com/eol_images/Entire_Site/20261203/411d8e43-7279-4a13-863e-7d4f49990a79_1796326557.jpg?fit=around%7C1200:1200&output-quality=90&crop=1200:1200;center,top",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796678346817-3",
    "slug": "impersonating-that-actor-again-honey-send-me-money",
    "title": "Impersonating 'That Actor' Again: \"Honey, Send Me Money\"",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "news.sbs.co.kr",
    "sourceUrl": "https://news.sbs.co.kr/english/article.do?news_id=N1008881732",
    "date": "2026-12-07",
    "image": "https://img.sbs.co.kr/newimg/news/20261207/202247809_1280.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796678348701-4",
    "slug": "k-pop-star-gina-choi-breaks-silence-on-sex-work-scandal-teases-comeback-plan",
    "title": "K-Pop Star Gina Choi Breaks Silence on Sex Work Scandal, Teases Comeback Plan",
    "summary": "K-pop star G.NA—real name Gina Choi—addressed the prostitution allegations that led to her 2016 fine: “I did not do the things people say I did.”",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "yahoo.com",
    "sourceUrl": "https://www.yahoo.com/entertainment/videos/k-pop-star-gina-choi-212003938.html",
    "date": "6 days ago",
    "image": "https://s.yimg.com/lo/mysterio/api/dee4901e35575d290ba38bcec898a8c9f16198f76373833cfdeb2c7670404106/lightyear_networkapi/resizefill_w1200%3Bquality_80%3Bformat_jpg/https%3A%2F%2Fmedia.zenfs.com%2Fen%2Fe_news_video_696%2F9f4bd3cc441295a981064ac7549fdc07.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796678349684-5",
    "slug": "top-star-faces-massive-backlash-for-accusing-other-celebrities-of-wrongdoing",
    "title": "Top Star Faces Massive Backlash For Accusing Other Celebrities Of Wrongdoing",
    "summary": "A top Korean star is facing criticism for inappropriate remarks after casually mentioning baseless rumors about celebrities committing a crime.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/news/top-star-faces-massive-backlash-accusing-celebrities-wrongdoing/",
    "date": "1 day ago",
    "image": "https://image.koreaboo.com/2026/12/Park-Myung-Soo-FI-2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796678350758-6",
    "slug": "two-countries-celebrities-fell-in-love-but-broke-up-top-drama-world",
    "title": "Two countries celebrities fell in love but broke up | TOP DRAMA WORLD",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61586541503733/videos/two-countries-celebrities-fell-in-love-but-broke-up-shortdrama-shorts-songseungh/2242806806274255/",
    "date": "2026-12-07",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796575567750-1",
    "slug": "6-high-profile-korean-couples-whose-partner",
    "title": "6 HIGH PROFILE KOREAN COUPLES WHOSE PARTNER ...",
    "summary": "This post reports on a celebrity scandal involving a Korean actor. He is accused of having an affair, which allegedly caused his family to break up. The ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/allaboutkdrama2020/posts/6-high-profile-korean-couples-whose-partner-accused-of-cheating-koreanactor-kore/1671923848278934/",
    "date": "2026-12-06",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796575568140-2",
    "slug": "k-pop-star-gina-choi-breaks-silence-on-career-ending-prostitution-scandal",
    "title": "K-pop star Gina Choi breaks silence on career-ending 'prostitution' scandal ...",
    "summary": "K-pop star Gina Choi breaks silence on career-ending 'prostitution' scandal that left her suicidal after spending a decade living in 'fear'",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "dailymail.com",
    "sourceUrl": "https://www.dailymail.com/tvshowbiz/article-16333533/Gina-Choi-gna-scandal-truth-kpop.html",
    "date": "5 days ago",
    "image": "https://i.dailymail.com/1s/2026/11/30/23/112818683-0-image-m-54_1796082306613.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796575569023-3",
    "slug": "once-believed-to-be-dating-now-facing-a-strong-denial",
    "title": "ONCE BELIEVED TO BE DATING, NOW FACING A STRONG DENIAL ...",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/228426583063016/posts/1044185961487070/",
    "date": "2026-12-06",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796575569186-4",
    "slug": "yoo-joon-sang-and-song-seung-hwan-apologize-for-supporting-nam",
    "title": "Yoo Joon-sang and Song Seung-hwan Apologize for Supporting Nam ...",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/actors-apologize-for-supporting-nam-kyung-joo/2205098763697825/",
    "date": "2026-12-06",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796575570681-5",
    "slug": "6-korean-couple-who-starred-together-in-one-drama-and-ended-in-real",
    "title": "6 Korean Couple who starred together in one drama and ended in real ...",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/allaboutkdrama2020/videos/6-korean-couple-who-starred-together-in-one-drama-and-ended-in-real-and-some-got/1021106347063606/",
    "date": "2026-12-06",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796575571775-6",
    "slug": "top-5-popular-korean-couples-with-controversial-divorce",
    "title": "Top 5 POPULAR KOREAN COUPLES WITH CONTROVERSIAL DIVORCE",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/allaboutkdrama2020/videos/top-5-popular-korean-couples-with-controversial-divorce-koreanstars-koreandrama/1212322654482158/",
    "date": "2026-12-06",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796489156338-1",
    "slug": "kim-se-ui-detained-for-the-kim-soo-hyun-and-kim-sae-ron-case-speaks-immediately-",
    "title": "Kim Se Ui, Detained For The Kim Soo Hyun And Kim Sae Ron Case, Speaks Immediately After Release",
    "summary": "Kim Se Ui, head of the Garosero Research Institute, who was detained and indicted for defaming actor Kim Soo Hyun in relation to his scandal ... A Korean actor ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/news/kim-se-ui-detained-kim-soo-hyun-kim-sae-ron-case-speaks-immediately-after-release/",
    "date": "12 hours ago",
    "image": "https://image.koreaboo.com/2026/12/Kim-Se-Ui-FI-925x486-1.jpg?imop=Resize%2Cwidth%3D1200%3BConvert%2Cformat%3Djpeg&amp;Expires=1799161200&amp;KeyName=kb&amp;Signature=R4me0983PoIpAtSEPCg6p5Wu6UE=",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796489157524-2",
    "slug": "kim-soo-hyun-returns-to-public-life-after-being-cleared-of-allegations",
    "title": "Kim Soo-hyun returns to public life after being cleared of allegations",
    "summary": "Actor Kim Soo-hyun, cleared of the allegations against him, smiled as he stood before reporters. Ahead of his official return to activities in South Korea ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "biz.chosun.com",
    "sourceUrl": "https://biz.chosun.com/en/en-entertainment/2026/12/04/4X6RBDA3DJHJJFAGVOVKACBDYI/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796489158810-3",
    "slug": "youtuber-who-was-arrested-for-defaming-actor-kim-soo-hyun-granted-bail",
    "title": "YouTuber who was arrested for defaming actor Kim Soo-hyun granted bail",
    "summary": "Conservative YouTuber Kim Se-ui has been granted bail by a Seoul court after his arrest on charges of spreading false claims about actor Kim Soo-hyun.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "koreajoongangdaily.com",
    "sourceUrl": "https://www.koreajoongangdaily.com/entertainment/youtuber-who-was-arrested-for-defaming-actor-kim-soohyun-granted-bail/13005226",
    "date": "2 days ago",
    "image": "https://image.koreajoongangdaily.com/12959759.jpg?imageId=12959759&x=0&y=0&cropw=100&croph=100&panox=0&panoy=0&panow=100&panoh=100&width=1200&height=683",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796489160011-4",
    "slug": "kim-soo-hyun-returns-to-south-korean-press-after-20-months-as-police-find-no-sus",
    "title": "Kim Soo-hyun Returns to South Korean Press After 20 Months as Police Find No Suspicion",
    "summary": "Actor Kim Soo-hyun appeared before South Korean reporters for the first time in about 1 year and 8 months after police decided not to refer a case against ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "mk.co.kr",
    "sourceUrl": "https://www.mk.co.kr/en/hot-issues/12226050",
    "date": "2 days ago",
    "image": "https://pimg.mk.co.kr/news/cms/202612/04/news-p.v1.20261204.2ea46396699142429790d12f268a5a87_R.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796489167142-5",
    "slug": "kim-soo-hyun-cleared-of-false-rumors-and-returns-with-bright-smile-the-korea-dai",
    "title": "Kim Soo-hyun — Cleared of False Rumors and Returns with Bright Smile - The Korea Daily",
    "summary": "Actor Kim Soo-hyun makes a confident public return after being cleared of false minor dating rumors, heading to Taiwan for the AAA 2026.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "en.koreadaily.com",
    "sourceUrl": "https://en.koreadaily.com/kim-soo-hyun-return-cleared-false-rumors/",
    "date": "2 days ago",
    "image": "https://en.koreadaily.com/wp-content/uploads/2026/12/202612040803776586_6b11fad6aebde.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796489167642-6",
    "slug": "actor-kim-soo-hyun-amid-legal-disputes-flashes-bright-smile-and-hand-heart-appea",
    "title": "Actor Kim Soo-hyun, amid legal disputes, flashes bright smile and hand heart… appears before press for first time in 1 year and 8 months",
    "summary": "Actor Kim Soo-hyun appeared before the press and fans after a long period following legal disputes. The photo shows actor Kim Soo-hyun departing for Taiwan ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "mt.co.kr",
    "sourceUrl": "https://www.mt.co.kr/en/entertainment/2026/12/04/2026120411015442888",
    "date": "2 days ago",
    "image": "https://thumb.mt.co.kr/cdn-cgi/image/w=1200,h=870,fit=cover,f=auto,quality=high,sharpen=2,g=face/21/2026/12/2026120411015442888_1.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796402197494-1",
    "slug": "k-pop-star-gina-choi-breaks-silence-on-2016-sex-work-scandal",
    "title": "K-Pop Star Gina Choi Breaks Silence on 2016 Sex Work Scandal",
    "summary": "K-Pop singer G.NA (real name Gina Choi) was fined $2 million won over prostitution charges, she emphasized her innocence",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "yahoo.com",
    "sourceUrl": "https://www.yahoo.com/entertainment/celebrity/articles/k-pop-star-gina-choi-195850543.html",
    "date": "21 hours ago",
    "image": "https://s.yimg.com/lo/mysterio/api/3b20db556fd89675f8bb377463eea798cc28cfd36e7f531c1a6def60e8c17a9c/lightyear_networkapi/resizefill_w1200%3Bquality_80%3Bformat_jpg/https%3A%2F%2Fmedia.zenfs.com%2Fen%2Fe__181%2F59ea2314f1f6d474828502f3c6b4dcb9.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796402197982-2",
    "slug": "6-high-profile-korean-stars-who-were-rrested-over-the-years-kdrama",
    "title": "6 HIGH PROFILE KOREAN STARS WHO WERE @RRESTED OVER THE YEARS | Kdrama",
    "summary": "1) Park Yoochun (JYJ/TVXQ) for purchasing and 2) Seungri (BigBang) for the Burning Sun scandal including prostitution mediation, embezzlement, and illegal",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/allaboutkdrama2020/videos/6-high-profile-korean-stars-who-were-rrested-over-the-years-koreanstars-koreanac/4054512614857018/",
    "date": "2026-12-04",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796402199132-3",
    "slug": "top-male-idols-photo-accused-of-featuring-alleged-girlfriends-clothes-amid-datin",
    "title": "Top Male Idol's Photo Accused Of Featuring Alleged Girlfriend's Clothes Amid Dating Accusations — Sparks Controversy",
    "summary": "This post reports on a celebrity scandal involving a Korean actor. He is accused of having an affair, which allegedly caused his family to break up.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/top-male-idols-photo-accused-of-featuring-alleged-girlfriends-clothes-amid-datin/1204765578877861/",
    "date": "2026-12-04",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796402199314-4",
    "slug": "hongmingis-ex-girlfriend-still-missing-she-has-reportedly-been-missing-for-four-",
    "title": "HongMinGi's EX-GIRLFRIEND STILL MISSING! She has reportedly been missing for four days, with police continuing search operations near Mapo Bridge. The disappearance comes months",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DgcTsGuS-uU/",
    "date": "2026-12-04",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796402199939-5",
    "slug": "kim-min-recalls-wildfire-action-and-show-controversy-actor-kim-min-was-honored-f",
    "title": "Kim Min Recalls Wildfire Action and Show Controversy. Actor Kim Min was honored for helping suppress a wildfire. He saw flames on his way home and helped put out the fire. Kim Min shared t",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/kim-min-recalls-wildfire-action-and-show-controversy/1674222827534111/",
    "date": "2026-12-04",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796402201261-6",
    "slug": "beloved-k-drama-actor-writes-petition-supporting-senior-actor-convicted-of-sexua",
    "title": "Beloved K-Drama Actor Writes Petition Supporting Senior Actor Convicted Of Sexually Assaulting Student",
    "summary": "South Korea's “Squid Game” actor O Yeong-su has been found guilty of sexual misconduct, a local court said Friday, after he was charged with assaulting a woman ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/beloved-k-drama-actor-writes-petition-supporting-senior-actor-convicted-of-sexua/1206689398685479/",
    "date": "2026-12-04",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796291075009-1",
    "slug": "ailees-k-drama-journey-from-fame-to-isolation",
    "title": "Ailee's K-Drama Journey: From Fame to Isolation",
    "summary": "Korean actress Choi Jin-sil, widely celebrated as \"The Nation's Actress,\" is regarded as one of the most tragic narratives in modern Korean entertainment ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/1892495424525266/posts/2695424260899041/",
    "date": "2026-12-03",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796291075427-2",
    "slug": "police-search-for-hongmingis-missing-ex-girlfriend-zapzee",
    "title": "Police search for #HongMinGi's missing ex-girlfriend | ZAPZEE",
    "summary": "The video is a news-style report about South Korean actor Hong Min Gi and his missing ex-girlfriend. Opening with portraits of Hong Min Gi and on-screen...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESqQEBxCJF12HtMmTLTA8JfGAfbBVpDyQuHtW5TJ-d6ZFo_SVKmrleYHRxqrvFHEXLlI1cw7ATIKvXYpmCfXdk63YUXoi_JxrpBOzFLzP4nfYkZ-yWLVolaAkt1wGKBNK_Ui3QV50K2S57pNffhSurMbFmoY3aFh-jiVlEgZhdYB1tJNeiIbStJG3HF8vOwrDChC_7vqmTkqiGd7I3WwSVNwT29k_BaLXBrWH8&gsessionid=tDQHC-56v2oMoRpzAwnq526f1nOZCF9fTCbNwDgtJ5R08RYMlPKUvw",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796291076879-3",
    "slug": "mydramalist-news-latest-k-drama-news-and-asian",
    "title": "MyDramaList News: Latest K-Drama News & Asian ...",
    "summary": "Stay updated with the latest in Asian dramas. Explore news, trending shows, upcoming releases, and in-depth features on MyDramaList News.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "news.mydramalist.com",
    "sourceUrl": "https://news.mydramalist.com/",
    "date": "9 hours ago",
    "image": "https://news.mydramalist.com/assets/mdlapp.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796291077384-4",
    "slug": "k-popk-drama-news-comebacks-and-more",
    "title": "K-Pop/K-drama News, Comebacks & More",
    "summary": "Don't miss what's happening in K-pop! Get the latest news, comebacks, releases, idol updates, and fan-favorite moments—all the K-pop stories you'll want to ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESZQHEIkXX5mNXI-ERxQwnphsBlKcIY3ydOi78aXgwUu38xJPVdoiYpLJDN_QnAuEjABPqeKiXaidJ7K14pqZS4PkfbksEOTOtNIhb-NS5Gs1woKsLl-picbi0gGCoG1avGWGV0mlB&gsessionid=tDQHC-56v2oMoRpzAwnq526f1nOZCF9fTCbNwDgtJ5R08RYMlPKUvw",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796291077655-5",
    "slug": "yang-hong-won-leaves-comment-amid-divorce",
    "title": "Yang Hong-won Leaves Comment Amid Divorce",
    "summary": "Yang is divorcing model Won Hyun-joo over infidelity claims. This is a Korean news-style video … sensationalist gossip reporting on a celebrity breakup.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESngEBxCJF16bM-Gl_M2AM99FXiiJoJdz-N7a7bCHsrH5RC-RUl8aBQTj9o2XcqLcELuZqvXFj9HCmTrf9ysjWy0tL0yjF-2sERCoXGEyBqjzGTuMUlPxFNTvmR5SfSKgGjCEpmsm5N0eRcMpGyjW514m3KH-NdJwBDsXSi5FU96xJbGtRhSC7NRqKRVNlaBF96Ng3DBp6RZBcT984B22oGg&gsessionid=tDQHC-56v2oMoRpzAwnq526f1nOZCF9fTCbNwDgtJ5R08RYMlPKUvw",
    "date": "2026-12-03",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796291077761-6",
    "slug": "palace-and-sunderland-eye-richarlison-tuesdays-gossip",
    "title": "Palace & Sunderland eye Richarlison - Tuesday's gossip",
    "summary": "Tottenham forward Richarlison is the subject of more interest from Premier League clubs, Brighton eye two rising stars from Barcelona, Brentford are keen on ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESjgEBxCJF11XlPCqFBe2B73btUgAZdghOIprjp2RSbEHY-tMimDBNKeBJDQzqBvtQrN2XC5Y1NrTfNBH3-8gy-F7lPdCuvgwuzYpJMrlVNi0ywbK6t9wyq35jUQX_9OmBXp-j1wwXBxSAMXij-4J-_VhL0l4bIiBKuzQAgfHnKZI8p9YAAhXik7dfz8DDI3FJ&gsessionid=tDQHC-56v2oMoRpzAwnq526f1nOZCF9fTCbNwDgtJ5R08RYMlPKUvw",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796188781638-1",
    "slug": "jung-ho-yeon-linked-to-james-bond-in-fan-editorial-wish-list",
    "title": "Jung Ho-Yeon Linked to James Bond in Fan Editorial Wish List",
    "summary": "Rumors are swirling online linking South Korean actress and model Jung Ho-yeon to the iconic James Bond franchise.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/pennymor7/videos/rumors-are-swirling-online-linking-south-korean-actress-and-model-jung-ho-yeon-t/2717085342076995/",
    "date": "2026-12-02",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796188783157-2",
    "slug": "rkdramas-stay-updated-on-korean-tv-shows-and-films",
    "title": "r/Kdramas - Stay Updated on Korean TV Shows & Films",
    "summary": "r/kdramas: A welcoming place for fans of kdramas. We are your online destination for all things kdrama. Come on in, take your shoes off and let's…",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESYAHEIkXXgfT_NHKA33riczM_2cW2NltLsB--8ZY0V3WS51XE9LL8YLmVXzV-rraxqgMhMUgBv537m_BN9QUEA9a_PqZBXy89HECAmDGx6jJpM2swL9jt58w2WEHdJU8Yrg&gsessionid=nZ8favrDXZrjJ4JQPiUfmhmHfjPh1UiBwNMUqm7TnHsBW6r0FNtbow",
    "date": "2 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796188783314-3",
    "slug": "december-2026-k-dramas-sacred-jewel-tantara-family",
    "title": "December 2026 K-Dramas: Sacred Jewel, Tantara, Family ...",
    "summary": "Number 10 is 'Yumi's Cells Season 3' starring Kim Go-eun, returning April 2026. Number 9 is Netflix's 'Can This Love Be Translated' starring Kim Seon- ho and Go ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/dramagalaxyy/videos/dramas-airing-in-december-2026-tantara-sacredjewel-familymatters-ahnbohyun-kdram/2239601730302147/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796188783976-4",
    "slug": "k-dramas-releasing-in-december-2026-on-netflix-and-other",
    "title": "K-dramas releasing in December 2026 on Netflix and other ...",
    "summary": "Upcoming K-dramas In December 2026! ❤✨ 05: #Gift 05: #SacredJewel 07: #Signal2 11: #Tantara 18: #FamilyMatters2 25: #OnYourGround #kdrama...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/505566004146406/posts/1636591341043861/",
    "date": "2026-12-02",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796188784082-5",
    "slug": "new-releases-on-disney-hulu-and-espn-in-december-2026",
    "title": "New Releases On Disney+, Hulu & ESPN In December 2026",
    "summary": "The Perfect Lie Season 1, Disney+ & Hulu. This scene is from the 2026 South Korean thriller series The Perfect Lie, featuring actors The Perfect Lie, Disney+ & ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESeQHEIkXXXb6RZFajDymLmXauVkUndrMw1fzuukrHJk6eFnxg5XChIUE8aQ4Ke9quTU6IvNm9u5RDncKH7AfnfcatFBUGouVKQ8daqVirTcwOGMWT6tye6nLT5Ijr8WQaQ_807HZ9OWg9vjdwzqtLbVEdkLLOcp65MHU&gsessionid=zPAyerZ1tEKrLyr-_lJz4_x5a9mM_bE1Goq3pAGBATUPLDPLCzhaaw",
    "date": "5 days ago",
    "image": "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/81DA63E266DDA1D836A613AF9CAD1F4EFD282EFF693B30BFF359BF6FBBEA1984/scale?format=webp&amp;width=1200",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796188784537-6",
    "slug": "portraits-of-delusion-genres-historical-mystery-horror",
    "title": "Portraits of Delusion Genres: Historical, Mystery, Horror ...",
    "summary": "Portraits of Delusion is an upcoming South Korean period mystery series set to premiere on Disney+ on January 6, 2027. ... new Korean drama coming to Disney+ on 6 ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESZgHEIkXXI2QURCSPq6H9BPMCZTG2bjMOI6t9rStTl2F2R1PDK3XCEOMUuE_RR_vS3bLii-sczfF-fj--8HFqrpe34U9-FsQkpIaTrcqf1nfbsO1OAuhfC75a3DEPzHMs6Np-NCpl3Q&gsessionid=zPAyerZ1tEKrLyr-_lJz4_x5a9mM_bE1Goq3pAGBATUPLDPLCzhaaw",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796071481277-1",
    "slug": "han-ji-min-threatener-fined-in-first-trial-kpopmap",
    "title": "Han Ji-min Threatener Fined In First Trial - Kpopmap",
    "summary": "An online user was fined for threatening actor Han Ji- min. The perpetrator was fined 6 million won for online threats. The user posted 19 threatening messages ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/han-ji-min-threatener-fined-in-first-trial/1651339429181801/",
    "date": "2026-11-30",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796071482378-2",
    "slug": "lim-ji-yeon-and-lee-do-hyun-officially-break-up-after-the-glory",
    "title": "Lim Ji Yeon and Lee Do Hyun Officially Break Up After The Glory",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramachinguyaa/videos/lim-ji-yeon-and-lee-do-hyun-have-officially-broke-up-following-the-report-lee-do/2364154541097184/",
    "date": "2026-11-30",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796071483133-3",
    "slug": "go-kyung-pyo-finally-appears-after-dui",
    "title": "Go Kyung-pyo Finally Appears After DUI",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DgM8xeMS_Le/",
    "date": "2026-11-30",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1796071483483-4",
    "slug": "remember-this-controvery-the-former-girlfriend-of-actor-hong",
    "title": "REMEMBER THIS CONTROVERY? 🤯 The former girlfriend of actor Hong ...",
    "summary": "The former girlfriend of actor Hong Min Ki, 24, has reportedly been reported missing, prompting authorities to begin a search in Seoul.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreanophiles/posts/remember-this-controvery-the-former-girlfriend-of-actor-hong-min-ki-24-has-repor/1607438101424116/",
    "date": "2026-11-30",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796071483638-5",
    "slug": "former-lover-of-hong-min-ki-missing-for-three-days-police-search-continues",
    "title": "Former lover of Hong Min-ki missing for three days… Police search continues",
    "summary": "A alleged that she had been subjected to assault and coerced into an abortion by Hong Min-ki. She claimed she was pressured to terminate the pregnancy",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "starnewskorea.com",
    "sourceUrl": "https://www.starnewskorea.com/en/star/2026/11/29/2026112913050510754",
    "date": "2 days ago",
    "image": "https://image.starnewskorea.com/cdn-cgi/image/f=auto,w=1200,h=675,fit=cover,g=face,q=high/21/2026/11/2026112913050510754_1.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1796071484610-6",
    "slug": "south-korean-actors-lee-do-hyun-and-lim-ji-yeon-have-reportedly-ended",
    "title": "South Korean actors Lee Do Hyun and Lim Ji Yeon have reportedly ended ...",
    "summary": "#South Korean actors Lee Do Hyun and Lim Ji Yeon have reportedly ended their romantic relationship after dating for approximately three years.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/armawathy.khyrana/videos/south-korean-actors-lee-do-hyun-and-lim-ji-yeon-have-reportedly-ended-their-roma/1422244133434294/",
    "date": "2026-11-30",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795970467553-1",
    "slug": "s-old-instagram-post-resurfaces-after-breakup-with-limjiyeon",
    "title": "s old instagram post resurfaces after breakup with - #LimJiYeon",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/ZAPZEEODK/videos/leedohyuns-old-instagram-post-resurfaces-after-breakup-with-limjiyeon/2867982900243128/",
    "date": "2026-11-29",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795970469176-2",
    "slug": "toward-the-end-of-the-year-theres-usually-a-tradition-at-one-south",
    "title": "Toward the end of the year, there's usually a tradition at one South ...",
    "summary": "Toward the end of the year, there's usually a tradition at one South Korean media outlet, Dispatch, of revealing news about idols, actors, and actresses...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61551933150668/posts/toward-the-end-of-the-year-theres-usually-a-tradition-at-one-south-korean-media-/122345515292064438/",
    "date": "2026-11-29",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795970469308-3",
    "slug": "south-korean-stars-han-so-hee-at-lee-do-hyun-mainit-na-tinanggap-ng-fans",
    "title": "South Korean stars han So-Hee at Lee Do-Hyun, mainit na tinanggap ng fans",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/gmanews/videos/south-korean-stars-han-so-hee-at-lee-do-hyun-mainit-na-tinanggap-ng-fans-saksi/1234107859556799/",
    "date": "2026-11-29",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795970475531-4",
    "slug": "k-drama-update-november-2026-new-releases-on-netflix-disney-prime-video",
    "title": "K-Drama Update November 2026: New Releases on Netflix, Disney+, Prime Video",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DramaDrop320/videos/k-drama-update-november-2026-annyeong-chingus-heres-whats-happening-in-the-k-dra/4307137242755971/",
    "date": "2026-11-29",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795970476232-5",
    "slug": "empress-remarriage-mdl-85-sajeeb-90-disney-2-francesca-next-door-2026",
    "title": "empress remarriage MDL: 8.5 | Sajeeb: 9.0 | Disney+ 2) Francesca Next Door (2026)",
    "summary": "12 K-Dramas Airing In November 2026 You Must Watch 1) The Remarried Empress (2026) Francesca Next Door (2026) One-of-a-Kind Romance (2026) Happy Anding (2026) ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DgNFbAfza0G/",
    "date": "2026-11-29",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795970476417-6",
    "slug": "upcoming-k-dramas-in-december-2026-december-5-gift-december-5-sacred-jewel-decem",
    "title": "Upcoming K-Dramas in December 2026 December 5: Gift December 5: Sacred Jewel December 7: The Signal December 11: Tantara December 18",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DgJnGLmovdw/",
    "date": "2026-11-29",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795883678755-1",
    "slug": "korean-actor-slammed-for-using-fan-letters-as-instagram-props-before-throwing-th",
    "title": "Korean Actor Slammed For Using Fan Letters As Instagram Props Before Throwing Them Away—And Then Getting Caught",
    "summary": "The controversy escalated on April 13th KST when actor Nam Yoon Soo reposted an inappropriate image of a balloon sculpture resembling female genitalia.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/korean-actor-slammed-for-using-fan-letters-as-instagram-props-before-throwing-th/1200954395925646/",
    "date": "2026-11-28",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795883679169-2",
    "slug": "kim-so-hyuns-love-interest-uncovering-her-mystery-boyfriend",
    "title": "Kim So Hyun's Love Interest: Uncovering Her Mystery Boyfriend",
    "summary": "Kim So Hyun has been rumored to be in relationships with actors Yang Se Jong and Song Kang, her co-stars in the dramas \"Temperature of Love\" and \"Nevertheless,\"",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "gvng.org",
    "sourceUrl": "https://www.gvng.org/kim-so-hyun-s-00337949/",
    "date": "1 day ago",
    "image": "https://www.gvng.org/uploads/kim-so-hyun-s-love-interest-uncovering_1200.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795883680465-3",
    "slug": "is-korean-actress-jung-ho-yeon-going-to-be-the-next-james-bond-girl",
    "title": "Is Korean actress Jung Ho-yeon going to be the next James Bond girl?",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/shorts/au682D0z4OI",
    "date": "2026-11-28",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795883682703-4",
    "slug": "any-k-drama-stars-you-stay-away-from-rkdramas",
    "title": "Any k drama stars you stay away from? : r/kdramas",
    "summary": "For me it’s Lee Hye-ri Ever since I watched my roomate is a gumiho I haven’t watched any of her projects. Which is too bad because I really ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1y79e2v/any_k_drama_stars_you_stay_away_from/",
    "date": "2026-11-28",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795883682757-5",
    "slug": "k-pops-biggest-dating-controversies-prove-that-love-can-come-at-a-serious-price-",
    "title": "K-pop's biggest dating controversies prove that love can come at a serious price in the idol industry! From Taeyeon and Baekhyun to Jennie and V, these celebrity romances sparked fan",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/indigomusicdotcom/videos/k-pops-biggest-dating-controversies-prove-that-love-can-come-at-a-serious-price/4739024316383456/",
    "date": "2026-11-28",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795883684236-6",
    "slug": "6-new-korean-dramas-you-dont-want-to-miss-december-2026-is",
    "title": "6+ New Korean Dramas You Don't Want to Miss! 🔥🤯 December 2026 is ...",
    "summary": "Some of the most anticipated releases include Gift starring Kim Woo-bin, The Sacred Jewel starring Ahn Bo-hyun, The Second Signal. Family Matters Season 2.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/top2ten.asia/posts/december-2026-k-dramas-6-new-korean-dramas-you-dont-want-to-miss-december-2026-i/1705349594939902/",
    "date": "2026-11-28",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795801682815-1",
    "slug": "stay-strong-actor-go-kyung-pyo-apologises-for-the-recent-drunk-driving-accident-",
    "title": "Stay strong!! Actor Go Kyung Pyo apologises For the recent Drunk Driving Accident (DUI) ...",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DgFa1giz-sa/",
    "date": "2026-11-27",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795801683522-2",
    "slug": "choi-hyun-wook-and-jung-chaeyeon-confirmed-for-new-romance-drama-green-light",
    "title": "Choi Hyun Wook and Jung Chaeyeon Confirmed for New Romance Drama 'Green Light'",
    "summary": "Ena's upcoming romance drama “Green Light,” K-Drama 9/21/2026. Disney+ Sets K-Drama Adaptation of 'Miracles of the",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/news/ni66128091/?ref_=nmnw_art_perm",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795801683664-3",
    "slug": "portraits-of-delusion-what-to-know-about-disneyhulus-new-k-drama",
    "title": "'Portraits Of Delusion': What To Know About Disney+/Hulu's New K-Drama",
    "summary": "Disney+ and Hulu have announced that the vampire K-drama 'Portraits of Delusion' will premiere on January 6, 2027.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "forbes.com",
    "sourceUrl": "https://www.forbes.com/sites/reginakim/2026/11/24/portraits-of-delusion-what-to-know-about-disneyhulus-new-k-drama/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795801683747-4",
    "slug": "disneys-no-1-show-just-became-its-biggest-korean-premiere-ever",
    "title": "Disney+'s No. 1 Show Just Became Its Biggest Korean Premiere Ever",
    "summary": "The Remarried Empress is another global hit for Disney+, a Korean fantasy romance that's quickly becoming one of the platform's biggest international hits.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "mensjournal.com",
    "sourceUrl": "https://www.mensjournal.com/entertainment/disneys-no-1-show-just-became-its-biggest-korean-premiere-ever",
    "date": "1 hour ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795801683954-5",
    "slug": "squid-game-star-officially-returns-to-netflix-with-3-part-release-next-month",
    "title": "'Squid Game' Star Officially Returns to Netflix With 3-Part Release Next Month",
    "summary": "Tantara premieres on Netflix on Friday, December 11. The series' 22-episode first season rolls out in 3 parts: Part I, December 11, 2026: Episodes 1–8; Part II: ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "collider.com",
    "sourceUrl": "https://collider.com/tantara-gong-yoo-netflix-december-2026-release-date/",
    "date": "3 days ago",
    "image": "https://static0.colliderimages.com/wordpress/wp-content/uploads/2026/11/song-hye-kyo-gong-yoo-tantara-1.jpg?w=1600&amp;h=900&amp;fit=crop",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795801684372-6",
    "slug": "are-you-know-what-title-this-drama-that-opened-2026-koreandramalovers",
    "title": "Are you know what title this drama that opened 2026? #koreandramalovers",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/261711786611176/posts/1191873923594953/",
    "date": "2026-11-27",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795716209809-1",
    "slug": "yang-hong-won-faces-drug-allegations-amid-divorce-an-accuser-raised",
    "title": "Yang Hong-won Faces Drug Allegations Amid Divorce. An accuser raised ...",
    "summary": "An accuser raised drug suspicions against rapper Yang Hong-won. Yang Hong-won's agency filed complaints against the accuser. His wife Won Hyun-joo announced ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/yang-hong-won-faces-drug-allegations-amid-divorce/1025482936491800/",
    "date": "2026-11-26",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795716211172-2",
    "slug": "kang-ji-hwan-returns-with-livestream-after-seven-years-as-sexual-assault-convict",
    "title": "Kang Ji-hwan returns with livestream after seven years as sexual assault conviction derailed career and led to S$8.5 million in damages",
    "summary": "In July 2019, Kang was arrested and charged with sexually assaulting and molesting two female staff members involved in a television production at his home in ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "zaobao.com.sg",
    "sourceUrl": "https://www.zaobao.com.sg/en/entertainment/kang-ji-hwan-returns-livestream-after-seven-years-sexual-assault-conviction-derailed-career-and-led",
    "date": "7 days ago",
    "image": "https://cassette.sphdigital.com.sg/image/zaobao/b51a445345e01fb90afce9d3eceaca3442bc7268371021fd0af5783760d98551",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795716212784-3",
    "slug": "won-hyun-joo-announces-divorce-from-yang-hong-won",
    "title": "Won Hyun-joo Announces Divorce From Yang Hong-won",
    "summary": "Won Hyun-joo announced she agreed to divorce Yang Hong-won. intense,' ended in divorce after 37 days due to infidelity, sensationalist gossip reporting on a ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/won-hyun-joo-announces-divorce-from-yang-hong-won/1909351117089594/",
    "date": "2026-11-26",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795716213397-4",
    "slug": "dui-kimsaeron-weena-zabvong",
    "title": "DUI 🍻 #KimSaeRon | Weena Zabvong",
    "summary": "This news report details the clearing of Korean actor Kim Soo Hyun in a dating scandal involving actress Kim Sae Ron.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/weena.meang/videos/dui-kimsaeron/2708596179621223/",
    "date": "2026-11-26",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795716214645-5",
    "slug": "12-k-dramas-airing-in-november-2026-you-must-watch-1-the-remarried-empress",
    "title": "12 K-Dramas Airing In November 2026 You Must Watch 1) The Remarried Empress ...",
    "summary": "1) The Remarried Empress (2026) 2) Francesca Next Door (2026) — neighbour romance … 11) The Substitute (2026) 12) Nine to Six (2026) — office romance. November ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/SajeebTalks/posts/12-k-dramas-airing-in-november-2026-you-must-watch1-the-remarried-empress-2026-e/1674152478059838/",
    "date": "2026-11-26",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795716214757-6",
    "slug": "8-new-korean-dramas-coming-out-in-november-2026-to-add-to-your-watch-list",
    "title": "8 New Korean Dramas Coming Out In November 2026 To Add To Your Watch List",
    "summary": "The Remarried Empress (Shin Min-Ah, Ju Ji-Hoon, Lee Jong-Suk, Lee Se-Young) · Premiere Date: November 4, 2026 · Network: Disney+ · Schedule: TBA · Genre: Fantasy, ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "inkistyle.com",
    "sourceUrl": "https://inkistyle.com/new-korean-dramas-november-2026/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795630914421-1",
    "slug": "kim-yoo-jung-is-going-viral-after-netizens-came-up-with-a-hilarious-theory-about",
    "title": "Kim Yoo Jung is going viral after netizens came up with a hilarious theory about why she's never had a public dating scandal. Over the years, the actress has starred opposite some of Korea's biggest",
    "summary": "Recently, the actor who was born on April 17, 1995, was hit by dating rumors with actress Park Ji Hyun. Ahn Hyo Seop is actually rumored to be dating actress, ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/620566886853642/posts/1476226357954353/",
    "date": "2026-11-25",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795630914701-2",
    "slug": "south-korea-111-students-caught-with-new-measures-against-cheating-at-suneung-ex",
    "title": "South Korea: 111 students caught with new measures against cheating at Suneung exam",
    "summary": "111 candidates were found with unauthorised smart devices during a high-stakes nationwide exam, several recent high-profile cheating scandals.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "bbc.com",
    "sourceUrl": "https://www.bbc.com/news/articles/cm3vgw1xevvwo",
    "date": "5 days ago",
    "image": "https://ichef.bbci.co.uk/news/1024/branded_news/f32a/live/51464610-e4cb-11f1-8ebd-0fa6091698b5.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795630915400-3",
    "slug": "top-20-korean-series-of-2026-netflix-disney-and-prime-video-best-k-dramas-ranked",
    "title": "Top 20 Korean Series of 2026 | Netflix, Disney+ & Prime Video — Best K-Dramas Ranked",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "m.youtube.com",
    "sourceUrl": "https://m.youtube.com/watch?v=2_JuvAca-dU",
    "date": "2026-11-25",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795630916340-4",
    "slug": "november-streaming-lineup-k-dramas-and-movies-on-netflix-hulu-disney-the-ultimat",
    "title": "November Streaming Lineup: K-Dramas & Movies on Netflix, Hulu, Disney+ | The Ultimate K-List",
    "summary": "This post announces the release dates for 11 new South Korean (K- Dramas) in November 2026. It presents a \"November watchlist,\" displaying a visual schedule ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/theUltimateKList/videos/so-many-dramas-movies-shows-and-i-cant-keep-up-who-else-feels-the-same-way-tell/1611319990229145/",
    "date": "2026-11-25",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795630917343-5",
    "slug": "netflixs-most-watched-new-k-dramas-of-2026-teach-you-a-lesson-tops-list-mydramal",
    "title": "Netflix's Most-Watched New K-Dramas of 2026: Teach You a Lesson Tops List | MyDramaList.Com",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/MyDramaListdotcom/videos/netflixs-most-watched-new-kdramas-of-2026-kdrama-koreandrama-netflix-mydramalist/1180852287740463/",
    "date": "2026-11-25",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795630918274-6",
    "slug": "korean-entertainment-news-k-pop-k-drama-movies-and-stars",
    "title": "Korean Entertainment News: K-POP, K-Drama, Movies & Stars",
    "summary": "Explore the latest Korean entertainment news covering K-POP, Jeon Do-yeon, a Stunning Best Actress Nominee on the Red Carpet. Yoo Hae-jin Shows Warm. Lee Jong- ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "global.topstarnews.net",
    "sourceUrl": "https://global.topstarnews.net/en/articleList.html?page=1&total=11172&sc_section_code=&sc_sub_section_code=&sc_serial_code=&sc_area=&sc_level=&sc_article_type=&sc_view_level=&sc_sdate=&sc_edate=&sc_serial_number=&sc_word=&sc_andor=&sc_word2=&box_idxno=&sc_multi_code=&sc_is_image=&sc_is_movie=&sc_user_name=&sc_order_by=&sc_region=",
    "date": "6 hours ago",
    "image": "https://global.topstarnews.net/image/logo/snslogotrans_20260907095853.png",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795547814625-1",
    "slug": "korean-actors-who-confirmed-their-breakup-this-year-and-left-fans",
    "title": "Korean actors who confirmed their breakup this year and left fans ...",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DgIAxGntH8j/",
    "date": "2026-11-24",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795547815092-2",
    "slug": "actor-lee-ga-seop-to-marry-non-celebrity-in-december",
    "title": "Actor Lee Ga-seop To Marry Non-Celebrity In December",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kpopmap/videos/actor-lee-ga-seop-to-marry-non-celebrity-in-december/1930303641273522/",
    "date": "2026-11-24",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795547816362-3",
    "slug": "the-world-of-love-review-south-korean-coming-of-ager",
    "title": "The World of Love review: South Korean coming-of-ager",
    "summary": "Yoon Ga-eun's South Korean coming-of-ager is a lesson in survival and joie de vivre, with an outstanding central performance from Seo Su-bin as the ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/SightSoundmag/posts/yoon-ga-euns-south-korean-coming-of-ager-is-a-lesson-in-survival-and-joie-de-viv/1795461842584561/",
    "date": "2026-11-24",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795547816537-4",
    "slug": "chae-soo-bin",
    "title": "Chae Soo-bin",
    "summary": "Bae Soo-bin (Korean: 배수빈 ; born July 10, 1994), known professionally as Chae Soo-bin (채수빈 ), is a South Korean actress. Chae made her acting debut ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Chae_Soo-bin",
    "date": "3 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/98/Chae_Soo-bin_in_March_2026.png?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail_unscaled",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795547816971-5",
    "slug": "a-hunt-for-test-cheats-with-phone-alerts-and-eyeglasses-checks",
    "title": "A Hunt for Test Cheats With Phone Alerts and Eyeglasses Checks",
    "summary": "South Korea sent three loud emergency alerts to every phone in the country as part of a campaign to keep students taking a grueling test honest.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "nytimes.com",
    "sourceUrl": "https://www.nytimes.com/2026/11/18/world/asia/south-korea-cheating-college-exam-suneung.html",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795547817260-6",
    "slug": "hulus-best-k-drama-of-2026-is-getting-an-anime-icymi-read-more",
    "title": "Hulu's best K-drama of 2026 is getting an anime. ICYMI, read more! 👇",
    "summary": "K-Dramas coming soon on Netflix. \"Can This Love Be Translated\" \"Boyfriend On Demand\" \"East Palace\" \"The WonderFools\" As confirmed ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/adultswholovecartoons/posts/hulus-best-k-drama-of-2026-is-getting-an-anime-icymi-read-more-/1621057796734568/",
    "date": "2026-11-24",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795463137387-1",
    "slug": "seo-ye-ji-forbade-her-boyfriend-from-getting-close-to-his-co-star",
    "title": "Seo Ye-ji Forbade Her Boyfriend From Getting Close to His Co-star 😳📱",
    "summary": "This post is a celebrity gossip report about the alleged romantic relationship between South Korean actor Kwak Si-yang and singer Yoo Ji-ae. The narrator claims ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100084602036000/videos/seo-ye-ji-forbade-her-boyfriend-from-getting-close-to-his-co-star-seoyeji-kimjun/1147161641098610/",
    "date": "2026-11-23",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795463138338-2",
    "slug": "korean-actors-who-have-never-publicly-confirmed-a-relationship",
    "title": "Korean Actors Who Have Never Publicly Confirmed a Relationship ...",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100080146298347/videos/korean-actors-who-have-never-publicly-confirmed-a-relationship-viralreels%E3%82%B7-foryo/2955445018152971/",
    "date": "2026-11-23",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795463139414-3",
    "slug": "kim-soo-hyun-court-orders-actors-agency-to-pay-800m-won-to-cuckoo",
    "title": "Kim Soo-hyun — Court Orders Actor's Agency to Pay 800M Won to Cuckoo",
    "summary": "A South Korean court has ordered actor Kim Soo-hyun's agency to pay 870 million won in damages to Cuckoo following an advertising contract dispute.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "en.koreadaily.com",
    "sourceUrl": "https://en.koreadaily.com/kim-soo-hyun-agency-ordered-to-pay-800m-won-to-cuckoo/",
    "date": "3 days ago",
    "image": "https://en.koreadaily.com/wp-content/uploads/2026/11/c64cec90-1c71-4a2f-aed9-e7725cfd5528.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795463141375-4",
    "slug": "unraveling-the-rumors-is-park-bo-gum-married-to-kim-yoo-jung",
    "title": "Unraveling the Rumors: Is Park Bo Gum Married to Kim Yoo Jung?",
    "summary": "Rumors of a high-profile marriage between Park Bo Gum and Kim Yoo Jung have been circulating in the Korean entertainment industry for months.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "ftp.acp-mn.com",
    "sourceUrl": "https://ftp.acp-mn.com/unraveling-the-rumors-is-park-bo-gum-married-to-kim-yoo-jung",
    "date": "21 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795463151437-5",
    "slug": "upcoming-korean-drama-on-december-2026-gagan-explain",
    "title": "Upcoming Korean Drama on December 2026. | Gagan Explain",
    "summary": "'Tantara' – The drama will be released in three parts on Netflix: Part 1 on December 11, Part 2 on December 18, and Part 3 on December 25, all with Hindi ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/GaganExplained/videos/upcoming-korean-drama-on-december-2026/1675442590972111/",
    "date": "2026-11-23",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795463152225-6",
    "slug": "disney-series-portraits-of-delusion-starring-suzy-and-kim-seon-ho-postponed-to-2",
    "title": "Disney+ series 'Portraits of Delusion' starring Suzy and Kim Seon-ho postponed to 2027",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/netflixkoreanseries/posts/41421362224129948/",
    "date": "2026-11-23",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795362725691-1",
    "slug": "is-this-true-are-they-really-dating-who-is-she-im-just-so-shocked-oppa",
    "title": "Is this true? Are they really dating? Who is she? Im just so shocked. Oppa 😭😲",
    "summary": "This video presents a series of rumored romantic relationships involving popular South Korean celebrities from the drama and music industries.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/netflixkoreanseries/posts/41472846555648181/",
    "date": "2026-11-22",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795362726083-2",
    "slug": "south-korea-cheating-scandal-are-ai-smart-glasses-a-threat-to-exams",
    "title": "South Korea cheating scandal: Are AI smart glasses a threat to exams?",
    "summary": "South Korea is racing to fix potential security gaps in upcoming exams after a top scorer on a national test admitted to using artificial intelligence to cheat.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "aljazeera.com",
    "sourceUrl": "https://www.aljazeera.com/news/2026/11/17/south-korea-cheating-scandal-are-ai-smart-glasses-a-threat-to-exams",
    "date": "5 days ago",
    "image": "https://www.aljazeera.com/wp-content/uploads/2026/11/AP26320265886735-1794904238.jpg?resize=1920%2C1440",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795362726885-3",
    "slug": "would-you-date-a-k-drama-actoractress-hypothetical-question",
    "title": "Would you date a K-drama actor/actress? [Hypothetical Question]",
    "summary": "Korea has the weirdest celebrity culture. It's honestly insane how the most mundane can become scandalous and a career breaker in Korea. Not to mention the ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/KDramasWorld/comments/1xxtm3z/would_you_date_a_kdrama_actoractress_hypothetical/",
    "date": "2026-11-22",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795362726972-4",
    "slug": "south-koreas-high-stakes-university-exams-upended-by-ai-cheating",
    "title": "South Korea's high-stakes university exams upended by AI cheating ...",
    "summary": "South Korea has been gripped by revelations of AI-aided cheating, just days before more than half a million students are to sit high-stakes entrance exams.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "theguardian.com",
    "sourceUrl": "https://www.theguardian.com/world/2026/nov/18/south-korea-university-entrace-exams-ai-cheating-measures",
    "date": "3 days ago",
    "image": "https://i.guim.co.uk/img/media/291cc6ecd5e65b702c8158243baa0233602cba73/501_0_6827_5464/master/6827.jpg?width=1200&height=630&quality=85&auto=format&fit=crop&precrop=40:21,offset-x50,offset-y0&overlay-align=bottom%2Cleft&overlay-width=100p&overlay-base64=L2ltZy9zdGF0aWMvb3ZlcmxheXMvdGctZGVmYXVsdC5wbmc&enable=upscale&s=787a18999719b95db36330f92b1f35e3",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795362727217-5",
    "slug": "bae-doona",
    "title": "Bae Doona",
    "summary": "Bae Doona (Korean: 배두나 ; born October 11, 1979), anglicized as Doona Bae, is a South Korean actress and photographer. She debuted as a model and first ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bae_Doona",
    "date": "6 days ago",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Bae_Doona_at_Berlinale_2026.jpg/960px-Bae_Doona_at_Berlinale_2026.jpg?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795362727740-6",
    "slug": "8-new-korean-movies-and-series-of-2026-on-netflix-and-disney",
    "title": "8 New Korean Movies & Series of 2026 on Netflix & Disney+",
    "summary": "Here are 8 New Korean Movies & Series of 2026 on Netflix & Disney+. From gripping thrillers like to heartwarming romance dramas, this list covers the biggest K ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=kiupQBJVcIg",
    "date": "2026-11-22",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795276342887-1",
    "slug": "choi-dong-seok-faces-controversy-over-an-alleged-malicious-comment",
    "title": "⚖️ Choi Dong-seok faces controversy over an alleged malicious comment ...",
    "summary": "Choi Dong-seok faces controversy over an alleged malicious comment targeting his ex-wife, Park Ji-yoon! The case has reportedly been referred to prosecutors.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/newsade24/posts/%EF%B8%8F-choi-dong-seok-faces-controversy-over-an-alleged-malicious-comment-targeting-h/1593371236151355/",
    "date": "2026-11-21",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795276343201-2",
    "slug": "kim-soo-hyuns-agency-has-been-ordered-to-pay-cuckoo-around-870",
    "title": "Kim Soo Hyun's agency has been ordered to pay Cuckoo around 870 ...",
    "summary": "South Korean actor Kim Soo Hyun is reportedly being sued by two advertising (CF) companies for over 300 billion KRW (approximately $2 million USD) following a ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/MyDramaListdotcom/posts/kim-soo-hyuns-agency-has-been-ordered-to-pay-cuckoo-around-870-million-won-but-t/1820128122871421/",
    "date": "2026-11-21",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795276343361-3",
    "slug": "are-celebrities-royalty-cha-ye-ryun-leaves-comments-open-as-her",
    "title": "“Are Celebrities Royalty?” Cha Ye-ryun Leaves Comments Open as Her ...",
    "summary": "Allegations of school bullying involving actress Cha Ye-ryun have shown little sign of dying down, despite denials from her side.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "sportschosun.com",
    "sourceUrl": "https://www.sportschosun.com/en/celebrity/2026-11-19/202611190100122970011344",
    "date": "3 days ago",
    "image": "https://www.sportschosun.com/article/html/2026/11/19/2026111901001229700113442.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795276344770-4",
    "slug": "actor-ko-kyung-pyo-faces-backlash-following-traffic-dui-accident",
    "title": "Actor Ko Kyung Pyo Faces Backlash Following Traffic DUI Accident",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DfvRPgwCDRc/",
    "date": "2026-11-21",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795276345115-5",
    "slug": "korean-celebrities-breakup-that-ended-in-shocking-way",
    "title": "KOREAN CELEBRITIES BREAKUP THAT ENDED IN SHOCKING WAY.",
    "summary": "It details the breakups of South Korean actors Yo Sung-ho and Lim Seju, who split in 2026; Lee Jong Sook and Ayu, who divorced in 2026; Young Kyung-ho and Choi ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61566168023726/videos/korean-celebrities-breakup-that-ended-in-shocking-way-kdrama/1140556005045686/",
    "date": "2026-11-21",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795276345721-6",
    "slug": "broadcaster-park-ji-yoon-has-denied-adultery-allegations-involving-her",
    "title": "Broadcaster Park Ji-yoon has denied adultery allegations involving her ...",
    "summary": "Park Ji-yoon has denied adultery allegations involving her male acquaintance and spoken out about her ongoing divorce battle with ex- husband Choi Dong-seok.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/pnglnvnsskm89/posts/broadcaster-park-ji-yoon-has-denied-adultery-allegations-involving-her-male-acqu/29583984357881407/",
    "date": "2026-11-21",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795192695751-1",
    "slug": "kim-yoo-jung-is-unstoppable-100-days-of-deception-maintains-10",
    "title": "KIM YOO-JUNG IS UNSTOPPABLE! 100 Days of Deception Maintains 10 ...",
    "summary": "Kim Yoo-jung is shining brighter than ever! Her latest drama, 100 Days of Deception, continues to make waves … exciting entertainment gossip. Scandal Explained",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "m.youtube.com",
    "sourceUrl": "https://m.youtube.com/watch?v=DjtuOHpG6pg",
    "date": "2026-11-20",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795192696976-2",
    "slug": "12-most-anticipated-korean-dramas-in-2027",
    "title": "12+ Most Anticipated Korean Dramas in 2027!",
    "summary": "20 K-Dramas With ZERO Romance You NEED To Watch In 2026! (LATEST!) · 10 K-Dramas Outside Netflix You NEED to Watch in 2026! · 30 Most TALENTED K-Drama Actors in ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=It0CdX6ed80",
    "date": "2026-11-20",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795192697851-3",
    "slug": "16-new-and-returning-december-2026-netflix-titlesspanning-k-dramas",
    "title": "16 new and returning December 2026 Netflix titles—spanning K-dramas ...",
    "summary": "Upcoming Korean and Japanese drama releases on Netflix this December: - #AlchemyOfSouls season 2: December 9 - #MoneyHeistKorea part 2: December 10 ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/azraelsmerrylandblog/posts/29116671831321578/",
    "date": "2026-11-20",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795192698065-4",
    "slug": "netflixs-most-watched-new-kdramas-of-2026",
    "title": "Netflix's Most Watched New Kdramas of 2026! ...",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/MyDramaListdotcom/posts/netflixs-most-watched-new-kdramas-of-2026-kdrama-koreandrama-netflix-mydramalist/1816726109878289/",
    "date": "2026-11-20",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795192698179-5",
    "slug": "netflix-unveils-2026-k-drama-lineup",
    "title": "Netflix Unveils 2026 K Drama Lineup",
    "summary": "November 2026 K-Drama Release List: The Remarried Empress & More. Full November 2026 K-drama calendar with release dates, main cast, genres and streaming ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/netflix-unveils-2026-k-drama-lineup",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795192698761-6",
    "slug": "disney-has-revealed-major-updates-to-its-upcoming-korean",
    "title": "\"Disney+ has revealed major updates to its upcoming Korean ...",
    "summary": "Korean Dramas Set to Premiere in October 2026: Oct 5 : BetweenSteps (ENA/ · Would you let a Korean shaman read your future? Disney+'s smash-hit supernatural ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/Df4TCC0BJ_L/",
    "date": "2026-11-20",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795107597308-1",
    "slug": "a-former-south-korean-police-officer-who-leaked-confidential",
    "title": "A former South Korean police officer who leaked confidential ...",
    "summary": "No preview available.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/_a/reel/DfqmkdLT8cS/",
    "date": "2026-11-19",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795107597985-2",
    "slug": "won-bin",
    "title": "Won Bin",
    "summary": "Won is one of the most elusive actors in South Korea. Due to the rarity of meeting him in person, other celebrities refer to him as a \"legendary dragon\".",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Won_Bin",
    "date": "4 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/62/Won_Bin_from_acrofan.jpg?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail_unscaled",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795107598613-3",
    "slug": "netflixs-guarding-stars-cast-is-the-gossip-girl-and-gilmore-girls",
    "title": "Netflix's 'Guarding Stars' Cast Is the 'Gossip Girl' and 'Gilmore Girls' ...",
    "summary": "Netflix's 'Guarding Stars' Cast Is the 'Gossip Girl' and 'Gilmore Girls' Crossover We Deserve · 1) Leighton Meester plays Hanna Brooks · 2) Jared Padalecki plays ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "sg.news.yahoo.com",
    "sourceUrl": "https://sg.news.yahoo.com/netflix-guarding-stars-cast-gossip-160454154.html",
    "date": "1 day ago",
    "image": "https://s.yimg.com/lo/mysterio/api/d55d328472e4ca1acb47f45ad614969bde77cbab9e6053862aa8581829108e09/lightyear_networkapi/resizefill_w1200%3Bquality_80%3Bformat_jpg/https%3A%2F%2Fmedia.zenfs.com%2Fen%2Fcosmopolitan_438%2Ffbfec7930e4fbd4f0742ecc87fdcd6fc.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795107599449-4",
    "slug": "three-romance-k-dramas-premiering-in-november-2026",
    "title": "Three romance k-dramas premiering in November 2026",
    "summary": "Here is a quick look at what each series is about: #TheRemarriedEmpress: Streaming on Disney+, this fantasy romance stars Shin Min-a, Lee Jong-suk, and Ju Ji- ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/dramadazz20/posts/three-most-popular-romance-k-dramas-premiering-in-november-2026-from-royal-palac/122149228143106575/",
    "date": "2026-11-19",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795107599763-5",
    "slug": "10-upcoming-k-dramas-in-2026-you-cant-miss-from-perfect-crown-to",
    "title": "10 Upcoming K-Dramas In 2026 You Can't Miss: From Perfect Crown To ...",
    "summary": "Here is our list of 10 K-dramas we're looking forward to watching in 2026. 1. Can This Love Be Translated? Director: Yoo Young-eun Where To Watch: Netflix ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/es/news/ni65641464/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795107600023-6",
    "slug": "new-k-drama-releases-of-the-week-november-16-22",
    "title": "New K-drama releases of the week (November 16-22)",
    "summary": "Good Partner Season 2, The Blue Road, Love in Disguise and The Remarried Empress are new K-drama releases of the week (November 16-22, 2026) on OTT to ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "gqindia.com",
    "sourceUrl": "https://www.gqindia.com/content/new-k-drama-releases-of-the-week-november-16-22-13-new-korean-dramas-streaming-on-netflix-and-more",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795020834959-1",
    "slug": "korean-actor-ko-kyung-pyo-drunk-driving-scandal-explained",
    "title": "Korean Actor Ko Kyung-pyo Drunk Driving Scandal Explained",
    "summary": "Korean actor Ko Kyung-pyo (Reply 1988) was involved in a drunk driving crash in Seoul on November 14, 2026. We break down what happened, the CCTV footage, ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=zmpgdLnq_W8",
    "date": "2026-11-18",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795020835970-2",
    "slug": "yumcha-tea-time-tuesdays-celebs-gossip-oh-my-november-17-2026",
    "title": "Yumcha Tea Time Tuesdays 🫖 Celebs, gossip, oh my! — November 17, 2026",
    "summary": "If you have breaking news, gossip, or rumours have you heard recently about cdrama celebrities, idols, and stars this weekly post is a space for you to do this!",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/CDrama/comments/1xymmf4/yumcha_tea_time_tuesdays_celebs_gossip_oh_my/",
    "date": "2026-11-18",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795020836035-3",
    "slug": "south-korean-actor-ko-kyung-pyo-best-known-for-his-role-in-the-popular-k",
    "title": "South Korean actor Ko Kyung Pyo, best known for his role in the popular K ...",
    "summary": "South Korean actor Ko Kyung Pyo, best known for his role in the popular K-drama Reply 1988, has reportedly become embroiled in a drunk-driving controversy ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DfuLbqXItyo/",
    "date": "2026-11-18",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1795020836569-4",
    "slug": "justice-department-announces-actions-to-disrupt-north-koreas",
    "title": "Justice Department Announces Actions to Disrupt North Korea's ...",
    "summary": "The FBI remains committed to identifying, disrupting, and imposing cost on North Korean actors targeting the virtual asset community.” “North Korea's ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "justice.gov",
    "sourceUrl": "https://www.justice.gov/opa/pr/justice-department-announces-actions-disrupt-north-koreas-massive-theft-cryptocurrency",
    "date": "6 days ago",
    "image": "https://www.justice.gov/themes/custom/usdoj_uswds/images/metatag-image--press-release.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795020836782-5",
    "slug": "disney-is-doubling-down-on-korean-content-more-k",
    "title": "🇰🇷 DISNEY+ IS DOUBLING DOWN ON KOREAN CONTENT! MORE K ...",
    "summary": "Disney+ 2026 KOREAN DRAMA LINEUP✨️ (According to their Premiere Schedule) : Made In Korea (Season 1&2) LEADS : Hyun Bin, Jung Woo Sung, Won JiAn and Woo ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KDramaBuddiesPh/posts/-disney-is-doubling-down-on-korean-content-more-k-dramas-and-variety-shows-are-c/1134967762223165/",
    "date": "2026-11-18",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1795020837140-6",
    "slug": "top-6-upcoming-december-2026-k-dramas-on-netflix-and-disney",
    "title": "Top 6 Upcoming December 2026 K-Dramas on Netflix and Disney+",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61595367976702/videos/december-2026-upcoming-k-dramas-you-cant-miss-upcomingkdramas-decemberkdramas-kd/1660706779188284/",
    "date": "2026-11-18",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794935947149-1",
    "slug": "high-profile-k-stars-who-were-arrested-over-the-years",
    "title": "High Profile K-stars who were arrested over the years!",
    "summary": "The scandals discussed include Kim Sohn Cha-Ga's involvement in the \"burning sand\" scandal, Park Yujong's involvement in a G-Y-G and TVXQ scandal, Ji Soo being ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafans01/videos/high-profile-k-stars-who-were-arrested-over-the-years-koreanstars/1165036646467709/",
    "date": "2026-11-17",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794935948210-2",
    "slug": "jun-ji-hyun-is-in-talks-to-star-in-intimate-strangers-2",
    "title": "\"Jun Ji Hyun is in talks to star in 'Intimate Strangers 2, ...",
    "summary": "Jun Ji Hyun is in talks to star in 'Intimate Strangers 2,' Gong Hyo Jin's drama \"When the Stars Gossip.\"",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DfysvgNo5C3/",
    "date": "2026-11-17",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794935948491-3",
    "slug": "sulli",
    "title": "Sulli",
    "summary": "Choi Jin-ri (Korean: 최진리 ; March 29, 1994 – October 13 or 14, 2019), known professionally as Sulli (/ˈsʌli/), was a South Korean singer and actress.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sulli",
    "date": "5 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Sulli-2019_%28derived%29.jpg?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail_unscaled",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794935948592-4",
    "slug": "top-6-upcoming-december-2026-k-dramas-on-netflix-and",
    "title": "Top 6 Upcoming December 2026 K-Dramas on Netflix and ...",
    "summary": "\"The Second Signal,\" which is noted to be streaming on Netflix. \"Take Charge of My Heart\" (released on October 9, 2026), and \"Love on a Discipline\" (released ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61595367976702/videos/1660706779188284/",
    "date": "2026-11-17",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794935949315-5",
    "slug": "tantara-official-teaser-netflix-eng-sub",
    "title": "Tantara | Official Teaser | Netflix [ENG SUB]",
    "summary": "The Netflix Series “Tantara” begins streaming worldwide, only on Netflix. Part 1: December 11, 2026 Part 2: December 18, 2026 Part 3: December 25, 2026",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=A0niUtf-pXU",
    "date": "2026-11-17",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794935950144-6",
    "slug": "november-2026-is-bringing-some-exciting-k-dramas-and-if",
    "title": "November 2026 is bringing some exciting K-dramas, and if ...",
    "summary": "November 2026 K-drama Watchlist 1. The Remarried Empress Release Date: 4 November Episodes: 10 Genre: Fantasy, Romance, Historical An empress seeks a new ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DfuOxSPACX0/",
    "date": "2026-11-17",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794851398537-1",
    "slug": "son-ye-jin-news-8-big-korean-celebrity",
    "title": "🚨 SON YE-JIN NEWS! ❤️ 8 BIG KOREAN CELEBRITY ...",
    "summary": "Other updates include actress Shin Min-A's comments on how she would respond to infidelity, and actor Sun Sung-Tae's account of meeting ethnic Korean families ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61567212300189/videos/-son-ye-jin-news-%EF%B8%8F-8-big-korean-celebrity-updates-you-probably-missed-which-kore/1882265272943202/",
    "date": "2026-11-16",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794851399632-2",
    "slug": "celebrity-news-gossip-photos-and-videos",
    "title": "Celebrity News, Gossip, Photos and Videos",
    "summary": "Korean star Jeon Do-yeon. Jensen Huang over affair scandal, Bowen Yang returns Surprise! Bowen Yang shows up on \"Saturday Night Live\" to spoof Nvidia CEO ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "usatoday.com",
    "sourceUrl": "https://www.usatoday.com/entertainment/celebrities/",
    "date": "11 hours ago",
    "image": "https://www.usatoday.com/tangstatic/sites/usat/og-image-q1a2z3fb72acfa.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794851399868-3",
    "slug": "the-upcoming-k-drama-starring-suzy-and-kim-seon-ho",
    "title": "The upcoming K-drama starring Suzy and Kim Seon-ho ...",
    "summary": "Korea has officially announced that Suzy and Kim Seon Ho's highly anticipated drama “Delusion” will premiere in 2026. 2026 exclusively on Disney+.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DramalistOfficial/posts/the-upcoming-k-drama-starring-suzy-and-kim-seon-ho-was-originally-announced-for-/122212717376766631/",
    "date": "2026-11-16",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794851400071-4",
    "slug": "the-remarried-empress-tops-k-drama-buzz-rankings-over",
    "title": "The Remarried Empress tops K-drama buzz rankings over ...",
    "summary": "Disney+ and Hulu's The Remarried Empress is No. 1 on this week's most buzzworthy K-drama list, ahead of 100 Days of Deception, while Park Jinyoung leads the ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/news/ni66113164/?ref_=nm_nwr_1",
    "date": "9 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794851400401-5",
    "slug": "south-korea-has-become-a-global-entertainment",
    "title": "South Korea has become a global entertainment ...",
    "summary": "From Lee Min-ho and Kim Soo-hyun to Gong Yoo and Ma Dong-seok, these stars have helped shape the worldwide Korean Wave (Hallyu). Who is your favorite South ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DfvRCs2Hxei/?__d=11",
    "date": "2026-11-16",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794851400737-6",
    "slug": "5-korean-stars-who-have-been-fired-and-remove-from-their",
    "title": "5 Korean Stars who have been fired and remove from their ...",
    "summary": "This video details the scandals of five prominent Korean actors (K-pop idols) who have lost their fanbases due to serious controversies. The first is Park ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafans01/videos/5-korean-stars-who-have-been-fired-and-remove-from-their-drama-koreanstar-korean/1811499923434683/",
    "date": "2026-11-16",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794755695036-1",
    "slug": "son-ye-jin-make-headlines-again-8-big",
    "title": "SON YE-JIN MAKE HEADLINES AGAIN! 🇰🇷🔥 8 BIG ...",
    "summary": "It reports on actress Kim Yong Ji's private wedding and pregnancy announcement. It details new findings in a case involving actor Kim Soo Hyun, suggesting ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61567212300189/videos/son-ye-jin-make-headlines-again-8-big-korean-celebrity-updates-you-probably-miss/1794921605135121/",
    "date": "2026-11-15",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794755696741-2",
    "slug": "hulus-best-k-drama-of-2026-is-getting-an-anime-icymi",
    "title": "Hulu's best K-drama of 2026 is getting an anime. ICYMI ...",
    "summary": "K-Dramas coming soon on Netflix. \"Can This Love Be Translated\" \"Boyfriend On Demand\" \"East Palace\" \"The WonderFools\" As confirmed ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/adultswholovecartoons/posts/hulus-best-k-drama-of-2026-is-getting-an-anime-icymi-read-more-/1613076720866009/",
    "date": "2026-11-15",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794755696885-3",
    "slug": "upcoming-korean-dramas-to-watch-on-netflix",
    "title": "Upcoming Korean dramas to watch on Netflix",
    "summary": "Here's the upcoming Netflix original series (Korean drama) that you should look forward to: #GyeongseongCreature #SweetHome2 #DailyDoseOfSunshine #Ballerina # ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/netflixkoreanseries/posts/41279676598298512/",
    "date": "2026-11-15",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794755697049-4",
    "slug": "where-to-watch-k-drama-in-2026-top-9-streaming-platforms",
    "title": "Where to Watch K-Drama in 2026: Top 9 Streaming Platforms",
    "summary": "November 2026's Korean dramas and films to watch include Netflix's chart-topping Dead-End Job, Disney+'s royal fantasy romance The Remarried Empress, and ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "gamsgo.com",
    "sourceUrl": "https://www.gamsgo.com/blog/where-to-watch-kdrama",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794755697439-5",
    "slug": "from-dreaming-of-k-drama-actors-to-meeting-kang",
    "title": "From Dreaming of K-Drama Actors to Meeting Kang ...",
    "summary": "This video is a montage celebrating a fan's dream of meeting a K-Drama actor in real life. It features clips of the creator meeting actor Kang Hanewl, ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/MajidMushtaqOfficial/videos/-dreams-come-true-which-korea-actor-actress-or-idol-would-you-want-to-meet-in-li/1121822807404346/",
    "date": "2026-11-15",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794755698613-6",
    "slug": "its-weird-how-our-local-tv-networks-and-media-outlets",
    "title": "It's weird how our local TV networks and media outlets ...",
    "summary": "It's weird how our local TV networks and media outlets have been giving so much attention to incidents involving Korean celebrities and singers on their social ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Pinoyhistorygroup/posts/its-weird-how-our-local-tv-networks-and-media-outlets-have-been-giving-so-much-a/1664213335074730/",
    "date": "2026-11-15",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794667384609-1",
    "slug": "new-k-dramas-and-dramas-for-november-2026",
    "title": "New K-dramas and dramas for November 2026",
    "summary": "2026 is packed with new releases for K-drama lovers! several of these productions already have announced release dates on streaming platforms like Netflix, ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=UbjuWrCODCQ",
    "date": "2026-11-14",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794667385430-2",
    "slug": "last-kdrama-of-2026-finally-coming-tantara-trailer",
    "title": "Last Kdrama Of 2026 😭 Finally Coming - Tantara Trailer ...",
    "summary": "Netflix confirmed it today: Tantara, the epic period K-drama starring Song Hye Kyo and Gong Yoo, premieres worldwide on Friday, December 11, 2026.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DfsJcrezg_e/",
    "date": "2026-11-14",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794667385852-3",
    "slug": "november-2026-k-drama-lineup-9-new-series",
    "title": "🔥 NOVEMBER 2026 K-DRAMA LINEUP — 9 NEW SERIES ...",
    "summary": "November 3 | Disney+ 2. One-of-a-Kind Romance (2026) Happy Anding (2026) What a Boss Wants (2026) The Remarried Empress — Disney+ 📅 NOVEMBER 6 * Francesca Next ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100069382855369/posts/-november-2026-k-drama-lineup-9-new-series-to-watch-november-is-bringing-a-fanta/1473255661663848/",
    "date": "2026-11-14",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794667386128-4",
    "slug": "best-korean-drama-to-watch-on-netflix-disney",
    "title": "Best Korean Drama To Watch on Netflix, Disney+",
    "summary": "This video counts down 10 of the best Korean thriller dramas to watch in 2026, #100DaysOfDeception. Watch on Netflix, Disney+",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=1BM9Oy8yjoQ",
    "date": "2026-11-14",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794667386892-5",
    "slug": "2027-is-bringing-more-exciting-korean-dramas-to-disney",
    "title": "2027 is bringing more exciting Korean dramas to Disney+! ...",
    "summary": "Upcoming K-dramas in October, Your Personal Taxi, Between Steps, Take Charge of My Heart, Doctor X, 100 Days of Deception, Make Me Tingle, Love in Disguise, ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dfpu_whuVgg/",
    "date": "2026-11-14",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794667387186-6",
    "slug": "2026-best-kdrama-tv-shows-released-so-far",
    "title": "2026 Best Kdrama TV Shows Released So Far",
    "summary": "The list includes popular series such as \"Agent Kim,\" \"The Scarecrow,\" \"The Wonder Fools,\" \"The East Palace,\" \"My Royal Nemesis,\" and \"Boyfriend on Demand.\"",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Mitchmoviess/videos/2026-best-kdrama-tvshows-released-so-far-kdrama-tvshowstowatch-mustwatch-bestsho/1074625708985499/",
    "date": "2026-11-14",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794585142245-1",
    "slug": "shocking-love-scandals-of-korean-celebrities-kdrama",
    "title": "Shocking Love Scandals of Korean Celebrities. #kdrama",
    "summary": "Korean Actors With Some of the Biggest Scandals That Shocked the Industry ✨️Kim soo hyun✨️ Accused of dating a minor ✨️Jung woo sung✨️ ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61566168023726/posts/shocking-love-scandals-of-korean-celebrities-kdrama/122256459104538934/",
    "date": "2026-11-13",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794585142564-2",
    "slug": "kdrama-fans-discuss-gossip-and-relationships",
    "title": "Kdrama fans discuss gossip and relationships",
    "summary": "actress HAN SOO HEE (female lead in Nevertheless), was embroiled in a dating scandal. She dated HYERI's ex boyfriend RYU JUN YEOL whom she dated for 7years",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/577440266493006/posts/2236153203955029/",
    "date": "2026-11-13",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794585142686-3",
    "slug": "k-drama-fans-react-to-gossip-topics-with-caution",
    "title": "K-Drama fans react to gossip topics with caution",
    "summary": "actress HAN SOO HEE (female lead in Nevertheless), was embroiled in a dating scandal. She dated HYERI's ex boyfriend RYU JUN YEOL whom she dated for 7years",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/890436395648423/posts/1894811451877574/",
    "date": "2026-11-13",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794585142816-4",
    "slug": "lee-min-hos-romantic-relationships-a-behind-the",
    "title": "Lee Min-Ho's Romantic Relationships: A Behind-the- ...",
    "summary": "The South Korean actor has been linked to several high-profile celebrities, including actresses Park Min-young, Bae Suzy, and Kim Go-eun.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "repticof.pro",
    "sourceUrl": "https://repticof.pro/indexwany/73108-leaked-news/",
    "date": "17 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794585143059-5",
    "slug": "2026-korean-web-series-upcoming-releases",
    "title": "2026 Korean Web Series Upcoming Releases",
    "summary": "2026 is packed with Korean web series across Netflix, Disney+, and other platforms, with big titles like The Remarried Empress, Bloodhounds 2, and...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/fb-answers/2026-korean-web-series-upcoming-releases/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794585143213-6",
    "slug": "kim-min-ha-shares-struggles-of-being-not-a-standard",
    "title": "Kim Min-ha Shares Struggles of being NOT A STANDARD ...",
    "summary": "This video explores South Korean actress Kim Min-ha's struggle with conforming to the industry's narrow beauty standards. It highlights the public criticism ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100080146298347/videos/kim-min-ha-shares-struggles-of-being-not-a-standard-beauty-in-south-korean-enter/2632938287130641/",
    "date": "2026-11-13",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794501064084-1",
    "slug": "why-did-sion-go-quiet-when-jun-kyung-was-mentioned",
    "title": "Why did Sion go quiet when Jun-kyung was mentioned? ...",
    "summary": "This post details the ongoing controversy between South Korean actor Kim Soo Hyun and late K-pop star Sulli. The drama began after Soo Hyun received a \"clean ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61594634360857/videos/why-did-sion-go-quiet-when-jun-kyung-was-mentioned-were-they-really-just-friends/40517340744546734/",
    "date": "2026-11-12",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794501065877-2",
    "slug": "ham-so-won-and-jin-hua-still-kissing-after-divorce",
    "title": "Ham So Won and Jin Hua: Still Kissing After Divorce",
    "summary": "This video reports on the divorce of Korean actress Ham So Won and her husband, Jin Huayong. It features an interview where she confirms she is officially ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafans01/videos/famous-couple-who-still-kiss-even-after-divorced-koreanstars-koreanactor/1651660246699580/",
    "date": "2026-11-12",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794501067101-3",
    "slug": "5-new-k-dramas-october-2026-netflix-prime-and-disney",
    "title": "5 New K-Dramas October 2026 😍 Netflix, Prime & Disney+",
    "summary": "October 2026 mein aaye hain 5 zabardast naye K-dramas! Romance, horror, mystery, medical thriller, sab kuch hai is list mein.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=_YooYyROmYw",
    "date": "2026-11-12",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794501068029-4",
    "slug": "looking-for-what-to-watch-in-november-2026-browse",
    "title": "Looking for what to watch in November 2026? Browse ...",
    "summary": "✨ Get ready for another exciting month of Korean entertainment! November 2026 brings a fresh lineup of highly anticipated K-dramas across Disney+, Netflix, ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/bigrapidspioneer/posts/looking-for-what-to-watch-in-november-2026-browse-the-full-list-of-new-series-an/1772479738219267/",
    "date": "2026-11-12",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794501068150-5",
    "slug": "4-korean-romance-dramas-to-watch-in-2026",
    "title": "4 Korean romance dramas to watch in 2026 ...",
    "summary": "The Remarried Empress — Royal divorce, palace intrigue, and a second chance at love on Disney+. 🎙️ What a Boss Wants — Sung Hoon plays a CEO searching for ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DfmqWzJzUKh/",
    "date": "2026-11-12",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794501068755-6",
    "slug": "new-k-drama-releases-of-the-week-november-9-15",
    "title": "New K-drama releases of the week (November 9-15)",
    "summary": "Doctor X, The Remarried Empress, Love in Disguise and 100 Days of Deception are new K-drama releases of the week (November 9-15, 2026) on OTT to bookmark.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "gqindia.com",
    "sourceUrl": "https://www.gqindia.com/content/new-k-drama-releases-of-the-week-november-9-15-11-new-korean-dramas-streaming-on-netflix-and-more",
    "date": "9 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794412066751-1",
    "slug": "top-5-korean-actors-who-are-biggest-red-flags",
    "title": "Top 5 Korean actors who are biggest Red Flags ...",
    "summary": "1. Yoon Eun Hye 2. Goo Hye Sun 3. Yoon Shi Yoon 4. Go Ara 5. Kim Hyun Joong. Kim Hyun-joong – Scandal with ex-partner",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafans01/posts/top-5-korean-actors-who-are-biggest-red-flags-koreanactor/1689913899413213/",
    "date": "2026-11-11",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794412067154-2",
    "slug": "5-famous-korean-actresses-who-suffered",
    "title": "5 FAMOUS KOREAN ACTRESSES WHO SUFFERED ...",
    "summary": "Parkhan Yul, Bei Susie, Lisa Young, and Huang Yum Yum. Hong Seng-soo and Kim Min-hee, who faced a public accusation of infidelity; Lee Byung and Lee Min Young, ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafans01/videos/5-famous-korean-actresses-who-suffered-difficult-break-ups-koreanactress/1006073775159658/",
    "date": "2026-11-11",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794412067849-3",
    "slug": "5-things-to-know-about-shin-min-a-k-dramas-long-reigning",
    "title": "5 things to know about Shin Min-a, K-drama's long-reigning ...",
    "summary": "Shin Min-a, who plays Navier, a jilted empress with her eye on a second marriage, is a reassuring presence that Korean viewers have known for more than two ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "koreaherald.com",
    "sourceUrl": "https://www.koreaherald.com/article/10930959",
    "date": "2 days ago",
    "image": "https://wimg.heraldcorp.com/news/cms/2026/11/09/news-p.v1.20261109.72adf0ebbd13477d9f8593d72818b393_P1.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794412071575-4",
    "slug": "no-dating-rumors-no-public-scandals-just-pure-mystery",
    "title": "No dating rumors, no public scandals, just pure mystery! 👀 ...",
    "summary": "This video presents a series of rumored romantic relationships involving popular South Korean celebrities from the drama and music industries.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Atkpops/posts/no-dating-rumors-no-public-scandals-just-pure-mystery-these-korean-stars-know-ho/122148096033380538/",
    "date": "2026-11-11",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794412071751-5",
    "slug": "10-best-korean-series-on-netflix-and-disney-in-2026",
    "title": "10 Best Korean Series on Netflix & Disney + in 2026",
    "summary": "10 Best Korean Series on Netflix & Disney + in 2026 | New & Must-Watch K-Dramas Hello and Welcome to Asian Odyssey. There are quite a few new K-dramas ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=FpyQSy6f72M",
    "date": "2026-11-11",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794412072591-6",
    "slug": "the-remarried-empress-royal-romance-now-streaming",
    "title": "The Remarried Empress Royal Romance Now Streaming ...",
    "summary": "The video displays a character from the show, accompanied by a detailed schedule for the 2026 episodes, which are set to be released on November 11. The author ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DisneyPlus/videos/the-next-royal-romance-starts-right-herenow-streaming-theremarriedempress/28707162555652365/",
    "date": "2026-11-11",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794326486235-1",
    "slug": "6-high-profile-korean-couple-whose-partner",
    "title": "6 HIGH PROFILE KOREAN COUPLE WHOSE PARTNER ...",
    "summary": "This video is a slideshow-style gossip post about six Korean celebrities who have allegedly dated someone scandalously. features Moon Geun Young and Jung Geun ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafans01/posts/6-high-profile-korean-couple-whose-partner-was-accused-of-cheating-koreanstars-k/1689913466079923/",
    "date": "2026-11-10",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794326486657-2",
    "slug": "this-week-marks-one-year-since-the-passing-of-virginia",
    "title": "This week marks one year since the passing of Virginia ...",
    "summary": "This week marks one year since the passing of Virginia Jones (11/11/25), Lemnitzer leader in Korean War. Actress Diane Brewster",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/oakcrestfuneralservices/posts/this-week-marks-one-year-since-the-passing-of-virginia-jones-111125-john-norman-/1754512813340478/",
    "date": "2026-11-10",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794326486839-3",
    "slug": "what-is-the-best-literary-tv-adaptation-of-all-time",
    "title": "What is the Best Literary TV Adaptation of All Time?",
    "summary": "Earlier this year, we asked for your help determining the best modern literary film adaptation, and now we're back to consider the best literary adaptations* ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "lithub.com",
    "sourceUrl": "https://lithub.com/what-is-the-best-literary-tv-adaptation-of-all-time/",
    "date": "1 day ago",
    "image": "https://s26162.pcdn.co/wp-content/uploads/2026/11/tvheaderstaticblank.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794326487489-4",
    "slug": "it-was-a-total-miracle-how-rejection-led-sylvester-stallone",
    "title": "'It was a total miracle': How rejection led Sylvester Stallone ...",
    "summary": "In 1976, boxing drama Rocky turned its \"absolutely broke\" and unknown star and screenwriter, Sylvester Stallone, into an A-list sensation.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "bbc.com",
    "sourceUrl": "https://www.bbc.com/culture/article/20261104-how-sylvester-stallone-created-underdog-icon-rocky",
    "date": "4 days ago",
    "image": "https://ychef.files.bbci.co.uk/624x351/p0plmjc9.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794326488494-5",
    "slug": "this-week-in-tech-1109-transcript",
    "title": "This Week in Tech 1109 Transcript",
    "summary": "Fr. Robert Ballecer, Alan Malventano, joining us for a panel about the top tech stories of the week. the news broke on Friday night",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "twit.tv",
    "sourceUrl": "https://twit.tv/posts/transcripts/week-tech-1109-transcript",
    "date": "21 hours ago",
    "image": "https://twit.tv/images/meta-image-default-v4.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794326489412-6",
    "slug": "nba-latest-updates-yahoo-sports",
    "title": "NBA Latest Updates - Yahoo Sports",
    "summary": "Jalen Duren will miss at least another 2 weeks due to hamstring injury, Pistons report. Duren has been sidelined since Detroit's October 23 game against Miami.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "sports.yahoo.com",
    "sourceUrl": "https://sports.yahoo.com/nba/news/",
    "date": "1 day ago",
    "image": "https://s.yimg.com/cv/apiv2/sports/share/PD_010626-Social_Share_GENRIC_YAHOO_SPORTS-1200x630.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794148976794-1",
    "slug": "korean-celebrities-are-increasingly-finding-themselv",
    "title": "Korean celebrities are increasingly finding themselv",
    "summary": "Among them is the recent scandal surrounding actor Kim Soo-hyun and the late actress Kim Sae-ron. Allegations have emerged suggesting that Kim February 2025,",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/thekoreatimes/posts/korean-celebrities-are-increasingly-finding-themselves-at-the-center-of-controve/1452180680421026/",
    "date": "2026-11-08",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794148977266-2",
    "slug": "han-ji-min-has-proven-time-and-time-again-why-shes-one",
    "title": "Han Ji-min has proven time and time again why she's one ...",
    "summary": "Happy 44th birthday to South Korean actress Han Ji-min! ✨ Born on November 5, 1982, Han Ji-min made her acting debut in All In and Dae Jang Geum ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DfUik6sjIdB/",
    "date": "2026-11-08",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794148977652-3",
    "slug": "new-bad-girls-in-the-group-pick-me-girl-kdrama-moments",
    "title": "New Bad Girls in the Group: Pick Me Girl Kdrama Moments",
    "summary": "dark hair actress Lisa Young, who plays the character Rashto. sparking gossip and concern among palace ladies about a potential betrayal of the Empress.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/bestregardsfarhana/videos/new-bad-girls-in-the-group-bestregardsfarhana-kdramarecommendations-koreandrama-/1802956887643369/",
    "date": "2026-11-08",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794148978818-4",
    "slug": "ucla-center-for-korean-studies",
    "title": "UCLA Center for Korean Studies",
    "summary": "The UCLA Center for Korean Studies mission is to educate the American scholarly community and the broader American and Korean public about Korean ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "international.ucla.edu",
    "sourceUrl": "https://www.international.ucla.edu/korea/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794148981048-5",
    "slug": "upcoming-kdrama-premieres-in-november-2026",
    "title": "Upcoming Kdrama Premieres in November 2026",
    "summary": "Nov 4: The Remarried Empress on Disney+ \"The Remarried Empress\" (Disney+), \"Possible Love\" (Netflix), \"Sword & Silence\" (KBS2), and \"Blue Road\" (Netflix).",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/love.kdrama/posts/1755934579429884/",
    "date": "2026-11-08",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794148981190-6",
    "slug": "best-new-korean-dramas-of-2026",
    "title": "Best New Korean Dramas of 2026",
    "summary": "Discover the best new Korean dramas of 2026 (October & November) on Netflix, Disney+, and Prime Video. From romance and thrillers to mystery, fantasy, and ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/shorts/5Je-y-n52qc",
    "date": "9 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794062241356-1",
    "slug": "popular-actors-changed-appearance-sparks-plastic-surgery",
    "title": "Popular Actor's Changed Appearance Sparks Plastic Surgery ...",
    "summary": "A popular Korean attracted attention with his more defined eyes, sparking rumors that he got plastic surgery for double eyelids.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "collector.com.tr",
    "sourceUrl": "https://www.collector.com.tr/1024541128",
    "date": "7 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794062241705-2",
    "slug": "the-remarried-empress-is-now-streaming-cast-plot-and-more",
    "title": "The Remarried Empress Is Now Streaming: Cast, Plot & More",
    "summary": "November 4, 2026 Discover the fantasy romance K-drama now streaming on Disney+ and Hulu, stream now on Hulu and Disney+. a 4-episode premiere on November 4. ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "disneyplus.com",
    "sourceUrl": "https://www.disneyplus.com/explore/articles/the-remarried-empress",
    "date": "3 days ago",
    "image": "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/6D2F22B999B67F641A6BA870257AB1F0771354B3909E0D23C51063BA3B68EB47/scale?format=webp&amp;width=1200",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794062242317-3",
    "slug": "surprise-the-wait-is-over-the-remarried-empress-premieres-today",
    "title": "Surprise! The wait is over... The Remarried Empress premieres today!",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DisneyPlusIE/posts/surprise-the-wait-is-overthe-remarried-empress-premieres-today/1777037654432990/",
    "date": "2026-11-07",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1794062242531-4",
    "slug": "the-best-new-k-drama-releases-in-december-2026-and-where-you-can",
    "title": "The best new K-drama releases in December 2026 and where you can ...",
    "summary": "The confirmed December 2026 slate includes Sacred Jewel (JTBC, 5 December), Gift (tvN, 5 December), Tantara (Netflix, 11 December), Your Ground and Portraits ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "legit.ng",
    "sourceUrl": "https://www.legit.ng/entertainment/tv-shows/1739211-the-k-drama-releases-december-2026-watch-them/",
    "date": "3 days ago",
    "image": "https://cdn.legit.ng/images/1200x675/b7af04baf5edbd94.jpeg?v=1",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794062244589-5",
    "slug": "12-upcoming-korean-dramas-to-watch-in-november-2026-starring-park",
    "title": "12 upcoming Korean dramas to watch in November 2026 — starring Park ...",
    "summary": "12 upcoming Korean dramas to watch in November 2026 · 1. The Remarried Empress · 2. Francesca Next Door · 3. One of a Kind Romance · 4. Happy Anding · 5. What a Boss ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "gqindia.com",
    "sourceUrl": "https://www.gqindia.com/content/12-upcoming-korean-dramas-to-watch-in-november-2026-starring-park-min-young-kim-hye-yoon-lee-jong-suk-and-more",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1794062244778-6",
    "slug": "new-k-dramas-releasing-in-november-2026-your",
    "title": "🍿 NEW K-DRAMAS RELEASING IN NOVEMBER 2026! ✨ Your ...",
    "summary": "November 2026: The Remarried Empress: Nov 4 (Hulu/Disney +) Francesca Next Door: Nov 6 (Kocowa) One-of-A-Kind Romance: Nov 9 (Kocowa) What a Boss Wants: Nov 11 ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DfMvGTxEc6k/",
    "date": "2026-11-07",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793979393654-1",
    "slug": "a-seoul-court-asked-actor-kim-soo-hyun-to-narrow-his",
    "title": "A Seoul court asked actor Kim Soo-hyun to narrow his ...",
    "summary": "A Seoul court asked actor Kim Soo-hyun to narrow his request to have 45 YouTube videos about him taken down. The court also doubted it could rule the...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KoreaJoongAngDaily/posts/a-seoul-court-asked-actor-kim-soo-hyun-to-narrow-his-request-to-have-45-youtube-/1542994331199452/",
    "date": "2026-11-06",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793979394152-2",
    "slug": "lifeandculture",
    "title": "Life&Culture",
    "summary": "1. Social media's latest obsession is a scarf seller at Namdaemun Market · 2. K-drama's beloved duo Yoo Yeon-seok, Seo Hyeon-jin reunites after 10 years · 3.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESZQHEIkXXfNEZ2LjD9OZTBlpfg30l6tzNPsGxU0wvOERw0bt-wyKROg6ytKkOYhavx4QYxAAQlAtSI2czR4bpWbqiiSfxhWhAzqB94UZELYyImI0-AxKVieJC63sQtDOzWsvwUU1n",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793979394325-3",
    "slug": "is-ji-chang-wook-married-debunking-the-smear-that",
    "title": "Is Ji Chang Wook Married? Debunking the Smear That ...",
    "summary": "Is Ji Chang Wook Married? Debunking the Smear That Rattled Korea's Scandal Scene Source-wide speculation has cast a long shadow over actor Ji Chan.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESpgEBxCJF1y3XfgjXmvJnzhAWqTWstLHLPx1D1Zz-5Vxk0233NtnYuGtJuUhK5-OufmiwThOKfPPyVs7HYI3WjsuplD-EBnZs3J8oBj7_9BwWVRvbkc5wdnXQnZvRWbKwiZx6X7UWRhSk1xjUN0AsqCE67YZRlpgHbdPhqKw9a6_o6jZaFs3TBUbxb3p9c1jcAJAAS38XJBqFQbC-NcIxWuCcRmxa_St4",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793979394476-4",
    "slug": "latest-news-1-un-news",
    "title": "Latest News | 1 UN News",
    "summary": "World News in Brief: Korea tensions mount, UN demands answers over staff death in Yemen, Guterres in Spain, Nepal alert ahead of COP31. 5 November 2026. Peace ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESWAHEIkXXuiCQBv-d17xA2FrfUqirjNeCmqx5Me6epbxPQ4tcJ0fjqm4qkGXRpRfR0B_IYOUOGLoCjeBTKAqsVc9BCsTeIWDhMWHfcMOJDLhP_54l8e_iAu0",
    "date": "4 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793979394633-5",
    "slug": "united-states-forces-korea",
    "title": "United States Forces Korea",
    "summary": "Official homepage of United States Forces Korea (USFK) – your authoritative source for information on joint ROK-U.S. military operations, leadership, news, ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "usfk.mil",
    "sourceUrl": "https://www.usfk.mil/",
    "date": "1 hour ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793979395930-6",
    "slug": "k-drama-november-2026-is-here-and-its-loaded",
    "title": "K-DRAMA NOVEMBER 2026 IS HERE AND IT'S LOADED! ...",
    "summary": "Nov 4: The Remarried Empress (Disney+) Nov 14: Sword and Silence (Netflix) \"The Remarried Empress\" (Disney+), \"Possible Love\" (Netflix), \"Sword & Silence\" (KBS ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/MyKDramas/posts/-k-drama-november-2026-is-here-and-its-loaded-clear-your-schedule-grab-your-snac/1139750808755269/",
    "date": "2026-11-06",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793807734746-1",
    "slug": "shocking-k-drama-reveal-4-major-2026-hits",
    "title": "SHOCKING K-DRAMA REVEAL: 4 Major 2026 Hits ...",
    "summary": "Lee Min-ho's When the Stars Gossip may be one of the biggest examples that a huge budget doesn't guarantee success. Despite years of anticipation, the ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/chingunatics/posts/shocking-k-drama-reveal-4-major-2026-hits-named-industry-disappointments-south-k/1166126116191833/",
    "date": "2026-11-04",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793807735427-2",
    "slug": "ministry-of-trade-industry-and-resource",
    "title": "Ministry of Trade, Industry and Resource",
    "summary": "This website is the official electronic government website of the Republic of Korea ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "english.motir.go.kr",
    "sourceUrl": "https://english.motir.go.kr/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793807737136-3",
    "slug": "kbs-world",
    "title": "KBS WORLD",
    "summary": "Meet high-quality contents on KBS WORLD Radio in 11 languages, including news, K-pop, and online Korean-language classes. Also available are programs ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "world.kbs.co.kr",
    "sourceUrl": "http://world.kbs.co.kr/",
    "date": "1 day ago",
    "image": "http://world.kbs.co.kr/service/common/images/kwr_profile.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793807737986-4",
    "slug": "yet-another-accusation-post-is-being-posted-on-the-forum",
    "title": "Yet another accusation post is being posted on the forum! ...",
    "summary": "This post is a defense of actor Kim Soo-Hyun against online critics and \"haters.\" The author argues that the negativity and \"Schadenfreude\" directed at Soo-Hyun ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kplusnetwork/posts/yet-another-accusation-post-is-being-posted-on-the-forum-who-is-the-real-culprit/1457843779862578/",
    "date": "2026-11-04",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793807738194-5",
    "slug": "the-remarried-empress-korean-romantic-drama-to",
    "title": "'The Remarried Empress' Korean Romantic Drama To ...",
    "summary": "Epic romantic K-drama The Remarried Empress will premiere on Tuesday, Nov. 3 on Disney+ and Hulu, a day earlier than the original Nov. 4 premiere date.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "deadline.com",
    "sourceUrl": "https://deadline.com/2026/11/the-remarried-empress-korean-romantic-drama-early-release-1237211813/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793807738809-6",
    "slug": "a-new-era-of-love-betrayal-revenge-and-royalty-begins",
    "title": "A new era of love, betrayal, revenge & royalty begins! ❤️‍🔥 ...",
    "summary": "The much-awaited K-drama The Remarried Empress is coming TODAY! Premiere Date: November 4, 2026, debuting. Release Date: November 4, 2026. Disney Plus Kdrama, ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DfT2LGIKTWT/",
    "date": "9 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793720761314-1",
    "slug": "what-are-the-worst-received-k-dramas-of-2026-according",
    "title": "What are the worst-received K-dramas of 2026 according ...",
    "summary": "Perfect Crown, The Scandal, and Our Sticky Love were named among the three least-favoured K-dramas of 2026 by industry insiders.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/1611445255793545/posts/4582368105367897/",
    "date": "2026-11-03",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793720761644-2",
    "slug": "culture-koreanet-the-official-website-of-the-republic",
    "title": "Culture: Korea.net : The official website of the Republic ...",
    "summary": "News Focus; Culture. Policies · Business · Sci/Tech · Society · Culture · Food/Travel · Sports · People · Opinion · Korea in photos · Honorary Reporters.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "korea.net",
    "sourceUrl": "https://www.korea.net/NewsFocus/Culture",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793720762897-3",
    "slug": "part-1-with-cdrama-version-is-on-my-profile-november-is",
    "title": "Part 1 with cdrama version is on my profile🫶 November is ...",
    "summary": "NOVEMBER 2026 K-DRAMA & C-DRAMA CALENDAR! New premieres, romantic chaos, and some very swoonworthy leading men! YOUR NOVEMBER WATCHLIST: Nov 4 ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DfRPZrHPkhD/",
    "date": "2026-11-03",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793720763256-4",
    "slug": "new-k-dramas-on-netflix-in-november-2026",
    "title": "New K-Dramas on Netflix in November 2026",
    "summary": "'Tantara' Netflix Period K-Drama Series Officially Confirmed for December 2026 Release ... Korean Drama Film 'Possible Love' Sets November 2026 Netflix Release ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "whats-on-netflix.com",
    "sourceUrl": "https://www.whats-on-netflix.com/news/k-dramas/k-dramas-coming-to-netflix-november-2026/",
    "date": "4 days ago",
    "image": "https://www.whats-on-netflix.com/wp-content/uploads/2026/09/new-k-dramas-on-netflix-in-november-2026.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793720763486-5",
    "slug": "14-new-k-dramas-to-watch-in-november-2026",
    "title": "14 New K-Dramas To Watch In November 2026",
    "summary": "14 New K-Dramas To Watch In November 2026 · “The Remarried Empress” · “Francesca Next Door” · “One-of-a-Kind Romance” · “What a Boss Wants” · “Happy Anding” · “Sword ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "soompi.com",
    "sourceUrl": "https://www.soompi.com/article/1883792wpp/14-new-k-dramas-to-watch-in-november-2026",
    "date": "9 hours ago",
    "image": "https://0.soompi.io/wp-content/uploads/2026/11/03142620/november.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793720764151-6",
    "slug": "k-pop-and-k-drama-stars-facing-unfair-online-hate-and",
    "title": "K-pop and K-drama stars — Facing Unfair Online Hate and ...",
    "summary": "Recent events surrounding actors Kim Soo-hyun and Kim Sae- ron highlight the devastating consequences, prompting serious questions about the price of fame in ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KoreadailyUS/posts/k-pop-and-k-drama-stars-facing-unfair-online-hate-and-rumors/1451148080440909/",
    "date": "2026-11-03",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793641413657-1",
    "slug": "korean-celebrity-couples-who-dated-in-real-life-kdrama",
    "title": "Korean Celebrity Couples Who Dated in Real Life! #kdrama",
    "summary": "This video is a slideshow compilation listing Korean actors and actresses who were allegedly cheated on by their partners. Using still photos and on-screen text ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61566168023726/videos/korean-celebrity-couples-who-dated-in-real-life-kdrama/1664815268324639/",
    "date": "2026-11-02",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793641415296-2",
    "slug": "what-is-the-most-talked-about-k-drama-this-week",
    "title": "What is the most talked-about K-drama this week?",
    "summary": "TvN's “When the Stars Gossip” held onto its spot at No. 2 on the drama list, 's “When the Stars Gossip” took No. 4 on the drama list, with stars Lee Min Ho and ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/239469635396657/posts/1153212150689063/",
    "date": "2026-11-02",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793641415461-3",
    "slug": "did-you-know-that-the-phenomenon-of-celebrity-pregnancy",
    "title": "Did you know that the phenomenon of celebrity pregnancy ...",
    "summary": "For instance, in South Korea, celebrity scandals and rumors can dominate news cycles, impacting everything from popularity to branding. While some stars ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DfIHPKPHO21/",
    "date": "2026-11-02",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793641415830-4",
    "slug": "the-remarried-empress-exclusive-clip-premieres",
    "title": "The Remarried Empress Exclusive Clip Premieres ...",
    "summary": "South Korean drama \"The Remarried Empress,\" announcing that it is available for streaming on Disney Plus on November 4th.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/rottentomatoes/videos/check-out-this-exclusive-clip-from-the-new-romance-series-theremarriedempressthe/1129436376595492/",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793641417079-5",
    "slug": "here-are-the-upcoming-k-dramas-releasing-this-november",
    "title": "Here are the upcoming K-dramas releasing this November. ...",
    "summary": "Network: Disney+ Date: November 4, 2026. NOVEMBER 6 | Francesca Next Door Genre: Fantasy, Youth, Romance Also known as: Next ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DfPTBfOiYuz/",
    "date": "2026-11-02",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793641417396-6",
    "slug": "korean-dramas-premiering-in-november-2026",
    "title": "Korean dramas premiering in November 2026",
    "summary": "This post announces the release dates for four upcoming K-Dramas set to be released in November 2026. ... releasing across Netflix, Disney+, Prime Video ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/5183196318406087/posts/29249068988058817/",
    "date": "2026-11-02",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793544054358-1",
    "slug": "5-popular-korean-actors-with-huge-estimated",
    "title": "5 POPULAR KOREAN ACTORS WITH HUGE ESTIMATED ...",
    "summary": "This video addresses the long-standing rumor that South Korean actor Yong Hae-in is dating his co-star Kim Go-eun. It details their history as a couple, ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafans01/videos/5-popular-korean-actors-with-huge-estimated-net-worth-koreanactors/2138303430226912/",
    "date": "2026-11-01",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793544055656-2",
    "slug": "on-october-30-2026-actress-and-singer-victoriasong",
    "title": "On October 30, 2026, actress and singer #VictoriaSong ...",
    "summary": "A short paparazzi video allegedly showing C-drama actress #ZhouYe hugging and kissing a rumored boyfriend quickly spread across X, Weibo, and fan communities,",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/MyDramaclip/posts/on-october-30-2026-actress-and-singer-victoriasong-took-to-weibo-to-issue-a-brie/1103875512486059/",
    "date": "2026-11-01",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793544055834-3",
    "slug": "new-k-dramas-releasing-in-november-2026",
    "title": "NEW K-DRAMAS RELEASING IN NOVEMBER 2026!",
    "summary": "NEW K-DRAMAS RELEASING IN NOVEMBER 2026! Two crime dramas, \"Crash 2: Fury Road\" 11 upcoming Korean dramas, release dates, OTT streaming platforms (Netflix, ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/KdramaCasualTalk/comments/1xl1zof/new_kdramas_releasing_in_november_2026/",
    "date": "2026-11-01",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793544056062-4",
    "slug": "november-2026-is-stacked-with-new-k-dramas",
    "title": "November 2026 is stacked with new K-dramas",
    "summary": "November 2026 is stacked with new K-dramas — which of these 12 premieres is going straight to the top of your watchlist? @everyone #TheRemarriedEmpress ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/netflixkdrama/posts/1618469360024145/",
    "date": "13 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793544056244-5",
    "slug": "korean-actors-then-vs-now-jichangwook-goongyoo",
    "title": "Korean Actors Then Vs Now: Jichangwook, Goongyoo ...",
    "summary": "The reel showcases images of iconic characters, including Lee Min Ho, Ji Chang Wook, Kim Soo Hyun, Park Bo-gum, Song Kang, and Lee Byung Hun, highlighting their ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61572510481305/videos/korean-actors-then-vs-now-look-how-much-theyve-changed-jichangwook-goongyoo-leem/1099916996120058/",
    "date": "2026-11-01",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793544057378-6",
    "slug": "six-korean-actresses-rumored-pregnant-before-marriage",
    "title": "Six Korean Actresses Rumored Pregnant Before Marriage",
    "summary": "1) Trot singer Jang Yoon-jung announced her pregnancy shortly after marrying Do Kyung-wan, revealing they were expecting before the ceremony. 2) Actress Kim Hyo ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafans01/videos/korean-actress-who-were-rumored-to-be-pregnant-before-marriage/1104618349155525/",
    "date": "2026-11-01",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793456090957-1",
    "slug": "jeon-do-yeon",
    "title": "Jeon Do-yeon",
    "summary": "Jeon Do-yeon (Korean: 전도연 ; born February 11, 1973) is a South Korean actress. She began her career in television before making her film debut with The ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESZQHrOzAVxM0-TzPUMTsXq6gr3bGZEZignFfgTce9Var3blFPJjQTeKasX3aV6PhwdgjxInoivrAmH6JYt6itzoClJifzS-XWEgOBno2QMffa3SnvqQBdhVvSrBT5XU55VtUG3IHY",
    "date": "3 days ago",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Jeon_Do-yeon_in_2026.jpg/960px-Jeon_Do-yeon_in_2026.jpg?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793456092823-2",
    "slug": "did-you-know-that-celebrity-pregnancy-rumors-often-spread",
    "title": "Did you know that celebrity pregnancy rumors often spread ...",
    "summary": "Did you know that celebrity pregnancy rumors often spread like wildfire before any official announcement? Stars like Beyonce and Kylie Jenner faced intense ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESYwHrOzAVOU9fuhRpAOEc3dcpBL-u0YXNILGD02agFrV5hsMDOLnDDot-tJjvQRVnKU1R2brwsdUZsIvIEIVnAP7lfnWohK4q1gf79_bsubANKmQui6W8KjTPi8mOpF2j63IscA",
    "date": "2026-10-31",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793456093523-3",
    "slug": "12-of-the-best-new-k-dramas-to-watch-in-november-2026",
    "title": "12 of the best new K-dramas to watch in November 2026",
    "summary": "12 of the best new K-dramas to watch in November 2026, including The Blue Road on Netflix · 1. The Remarried Empress · 2. Francesca Next Door · 3. One-of-a-Kind ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "scmp.com",
    "sourceUrl": "https://www.scmp.com/lifestyle/k-drama/k-drama/article/3372714/12-best-new-k-dramas-watch-november-2026-including-blue-road-netflix",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793456093777-4",
    "slug": "these-are-the-ten-best-netflix-kdramas-cdrama-of-2026",
    "title": "These are the ten best #Netflix #Kdramas #cdrama of 2026!",
    "summary": "This video provides a curated list of ten highly anticipated Korean dramas scheduled for release on Netflix in 2026. It ranks them based on MyDramaList ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/MyDramaListdotcom/posts/these-are-the-ten-best-netflix-kdramas-cdrama-of-2026/1793470118870555/",
    "date": "2026-10-31",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793456094115-5",
    "slug": "best-korean-drama-to-watch-on-netflix",
    "title": "Best Korean Drama To Watch on Netflix",
    "summary": "Korean Netflix Dramas November 2026. Korean Dramas October 2026 | Best Korean Drama To Watch on Netflix, Disney+. Love in 60 Seconds",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESbAHrOzAVmQT-MhGldupLMD-zdq9VnINaYLxiJAyJj4pymi0OVTWHXghAoSV0JSuKal913JgtfKmGBh2Klwjd1XuSEyv1rTLE0KC5_rdPquThuJNUF_4TGfhWVYwz2uNP4YswftqrlX1eHmHTxQ&gsessionid=EgiwRzBITdew8HiNs4IcYhs65m6DNTZ719PexZ7CYIQj98fpaF9pVA",
    "date": "2026-10-31",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793456095714-6",
    "slug": "k-drama-cast-strikes-girl-group-pose-at-kim-bujang-press",
    "title": "K-Drama Cast Strikes Girl Group Pose at Kim Bujang Press ...",
    "summary": "This is a fan-made video tribute to South Korean K-pop star Kim Hyun- joong. , including Lee Jin-uk, Kim Jo-royung, Lee Sang-jun, Park Gyu- young, Kang Ae-sim, ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DatJoeDoe/videos/k-drama-legends-by-day-girl-group-members-by-night-/1100614896149140/",
    "date": "2026-10-31",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793371573977-1",
    "slug": "netflix-sets-korean-series-scandals-starring-son-ye-jin-ji",
    "title": "Netflix Sets Korean Series 'Scandals' Starring Son Ye-jin, Ji ...",
    "summary": "Netflix has confirmed the production of an upcoming Korean series, Scandals (working title), which will star Son Ye-jin (Crash Landing on You), Ji Chang-wook ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESYwHrOzAV7aTt5SXuFSl4g3bI1fRHWsNz9FdlkyDE73D1cWT5MqBx3bVGov2QJxHE-kYEw2t52e_Y-k6-uxoMVKMLXHdZg7YBqFFDt0s6JvYlCpzQWD7b-nB5y_j7AYfYvEKOgA",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793371574288-2",
    "slug": "11-new-k-dramas-coming-november-2026-watchlist",
    "title": "11 New K-Dramas Coming November 2026: Watchlist ...",
    "summary": "This post is a promotional announcement for the new Korean romantic drama series, \"Remarriage and Desires,\" which is set to be released on Netflix on July 15th.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61589911902684/videos/here-is-more-to-make-your-watchlist-longerdramas-coming-this-novemberremarriedem/2306481823484365/",
    "date": "2026-10-30",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793371575756-3",
    "slug": "7-new-korean-ott-releases-in-november-2026",
    "title": "7 new Korean OTT releases in November 2026",
    "summary": "Seven new Korean OTT releases arrive in November 2026. See 'Possible Love', 'The Blue Road' and more on Netflix, Disney+ and SBS.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAES6AEB6zswFQX6JO0jy0pLw5HSsFb7Rpve2vWhMCltNR3KWglpUWAGZD_aJwYMnajKyFrrJ9ajX_4Wdn7Quzl_fRP-BdAF1AS0tWSlRg-VimGLum8wg5hLh5qaVol5dWZw51lXHtxzNPSWoeQFFhJxZtXhFwJuzxNANpghRPB6hrKoEQL0B9MBh4V-0oZQghRoNejijRy_HrEJLN2fryUxzr5pbCXf8LnIo-c5Xtg5EKReaTh9B2yNYJwWseTnnRnO8HKe0apDhcusjuqpOp7WvkugTnB-_Dn-pbL3Hh7Os4CP73AC1BVKkUB0",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793371575957-4",
    "slug": "top-10-netflix-dramas-of-2026-kdrama-and-cdrama-picks",
    "title": "Top 10 Netflix Dramas of 2026: Kdrama and Cdrama Picks",
    "summary": "Q4(October-December) of 2026 'The Remarried Empress', '100 Days of Deception', and 'Study Group Season 2', their expected premiere dates between October and ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESrQEB6zswFbSCZFnLnmwUZ70jhWNA9gM4Fcrb80vOuylMGLaEwj1NNz5qQ-TJUWTHbCgxayEqI3CmMXpT_stZxplRSSplJzXAvCtuneqM3SOc3CcB9TCaimfAC1kgbg0A_b5qR5jpq7dgzWuy-pR1u4Jv7BuR-m7THiS7ioC7g3dABFGc8pC8kWVl75BL7BaGYOPooWrKXPrn06GlTYRByjsEYo9QnyznzpX1kB9bBA",
    "date": "2026-10-30",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793371576848-5",
    "slug": "october-best-korean-movie-to-watch-on-netflix-disney",
    "title": "October) | Best Korean Movie To Watch on Netflix Disney",
    "summary": "15 Best Korean Series on Netflix in 2026 | New & Must-Watch K-Dramas. Asian Odyssey · 309K views ; Lost Paradise (2026) 실낙원 Movie Trailer | EONTALK. EonTalk ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAESZgHrOzAV--MMyDvEEqjZO0Kxu8DQQ_iq3hUS0wrn_tGK3Vo3up8Jy1XTyWsGFGpTltJyE_O9s5pH2GIqL-sK7MLdY8FRwdvxuvOye2cpD0--7icoUhovY6WRRqnDIt7zbK9TTEp6sQ",
    "date": "2026-10-30",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793371577745-6",
    "slug": "made-in-korea-tv-series",
    "title": "Made in Korea (TV series)",
    "summary": "The second season was released on September 9, 2026. Made in Korea. The Korean logo of the series.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "google.com",
    "sourceUrl": "https://www.google.com/goto?url=CAEScgHrOzAVRnTBiuk2QC9DciEzaCIA2fbQF9c_BQFgR9vs_I5dD26jB0FeRqFe5QXeq4iiMltIhgDIN4PoXgSXDePPjTjuhPOvhaN_6toZaX2JoAFmGsOXZk7JbKomkO-a6T4qexgd55dRxcTnMzx6kf5uNw",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793285639719-1",
    "slug": "5-korean-celebrities-who-disappeared-from-the-media",
    "title": "5 Korean Celebrities Who Disappeared From the Media ...",
    "summary": "Specific allegations mentioned include Kim Sae-ron being found guilty of sexual assault, and Lee Seo-won being accused of sexual assault.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafans01/videos/5-korean-celebrities-who-have-seemingly-disappeared-from-media-spotlight-koreanc/1452605789566185/",
    "date": "2026-10-29",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793285641097-2",
    "slug": "netflix-sets-korean-series-scandals-starring-son-ye-jin",
    "title": "Netflix Sets Korean Series 'Scandals' Starring Son Ye-jin ...",
    "summary": "Netflix has confirmed the production of an upcoming Korean series, Scandals (working title), which will star Son Ye-jin (Crash Landing on You), Ji Chang-wook ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/it/news/ni65203438/",
    "date": "15 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793285641264-3",
    "slug": "upcoming-k-dramas-for-november-2026-romance",
    "title": "Upcoming K-Dramas for November 2026: Romance ...",
    "summary": "Upcoming K-Dramas for November 2026: Romance, Comedy & More on Netflix, Disney+ 'The Remarried Empress', the historical war drama 'The Great King Munmu', and ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Kdrama44hub6/videos/-upcoming-k-dramas-to-look-forward-to-in-november-2026-%EF%B8%8Fnovember-is-bringing-new/1806646693912911/",
    "date": "2026-10-29",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793285641901-4",
    "slug": "new-kdramas-coming-in-november-2026add-to",
    "title": "NEW kDRAMAS COMING IN NOVEMBER 2026.ADD TO ...",
    "summary": "The Remarried Empress – November 4 | Disney+ 💕 Possible Love – November 6 | Netflix ⚔️ Sword & Silence – November 14 | KBS2 🌊 Blue Road – Netflix",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/261711786611176/posts/1164033396379006/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793285642003-5",
    "slug": "new-k-drama-releases-of-the-week-october-26",
    "title": "New K-drama releases of the week (October 26",
    "summary": "The Perfect Lie, Dead-End Job, A Love Other Than Yours and Doctor X are new K-drama releases of the week (October 26 - November 1, 2026) on OTT to bookmark.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "gqindia.com",
    "sourceUrl": "https://www.gqindia.com/content/new-k-drama-releases-of-the-week-october-26-november-1-16-new-korean-dramas-streaming-on-netflix-and-more",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793285642115-6",
    "slug": "wife-and-i-are-hooked-on-korean-thrillers-what-should-we",
    "title": "Wife and I are hooked on Korean thrillers. What should we ...",
    "summary": "My wife and I have been binge-watching Korean dramas lately, and we're looking for our next show! Here's what we've watched so far: - The Glory - The ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/netflix/comments/1xek20x/wife_and_i_are_hooked_on_korean_thrillers_what/",
    "date": "2026-10-29",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793198868071-1",
    "slug": "k-pop-idols-who-faced-backlash-for-dating-kdrama",
    "title": "K-Pop Idols Who Faced Backlash For Dating! kdrama",
    "summary": "For the longest time, the idea of Korean celebrities dating is considered a 'scandal' over in the land of Hallyu. While the Korean Wave's recent globalization ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61566168023726/posts/k-pop-idols-who-faced-backlash-for-dating-kdrama/122252886710538934/",
    "date": "2026-10-28",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793198868254-2",
    "slug": "its-official-lee-min-ho-finally-announces-his-white",
    "title": "It's Official! Lee Min Ho Finally Announces His White ...",
    "summary": "Lee Min Ho and Song Hye Kyo are attracting attention among Korean entertainment fans as online discussions about the two popular South Korean stars continue ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=wp3wfN05dYs",
    "date": "2026-10-28",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793198869167-3",
    "slug": "top-4-most-awkward-dating-rumours-in-kibiz",
    "title": "Top 4 MOST AWKWARD DATING RUMOURS IN KIBIZ!",
    "summary": "This video is a slideshow compilation listing Korean actors and actresses who were allegedly cheated on by their partners. Using still photos and on-screen text ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/chingunatics/videos/top-4-most-awkward-dating-rumours-in-kibiz-koreanstars/2089562578348514/",
    "date": "2026-10-28",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793198869343-4",
    "slug": "jung-hae-ins-love-life-exposed-who-is-his-girlfriend",
    "title": "Jung Hae-in's Love Life EXPOSED! 😍 Who Is His Girlfriend ...",
    "summary": "Jung Hae-in's Love Life EXPOSED! Who Is His Girlfriend? Dating Rumours & Relationship Truth · Comments.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=23jNCGZYGD8",
    "date": "2026-10-28",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793198870193-5",
    "slug": "a-massive-korean-blockbuster-is-officially-cleared-to-air",
    "title": "A massive Korean blockbuster is officially cleared to air ...",
    "summary": "A massive Korean blockbuster is officially cleared to air despite its lead actor's explosive scandal, CONFIRMED: zero recastings, zero AI face-swapping!",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61572977405521/posts/a-massive-korean-blockbuster-is-officially-cleared-to-air-despite-its-lead-actor/122204726792765913/",
    "date": "2026-10-28",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793198870365-6",
    "slug": "new-k-drama-releases-to-stream-in-november-2026-on",
    "title": "New K-Drama Releases To Stream In November 2026 On ...",
    "summary": "New K-Drama Releases To Stream In November 2026 On Netflix, Disney+, Hulu, And More · 1. Remarried Empress – November 4 · 2. Happy Anding – November 6 · 3. One of ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/lists/new-k-drama-release-dates-november-2026-netflix-disney-watch/",
    "date": "1 day ago",
    "image": "https://image.koreaboo.com/2026/10/new-k-dramas-november-2026-to-watch-netflix-disney-streaming-where-to-watch.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793109187055-1",
    "slug": "constance-wu-wears-cult-gaia-feathered-mini-dress-at",
    "title": "Constance Wu Wears Cult Gaia Feathered Mini Dress at ...",
    "summary": "This video shows Filipino-American actress Liza Soberano and South Korean actor Lee Dong-wook interacting and posing for photos at an event.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/thefashionbomb/videos/constance-wu-stepped-out-for-the-nyc-premiere-of-the-terminal-list-wearing-the-1/1087204227256740/",
    "date": "2026-10-27",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793109188798-2",
    "slug": "f4-thailand-boys-over-flowers-cast-then-and-now-2026",
    "title": "F4 Thailand Boys Over Flowers Cast Then & Now 2026 ! ...",
    "summary": "F4 Thailand: Boys Over Flowers gave us one of the most iconic Thai drama casts ever assembled — and five years later the comments. Gossip \"F4 THAILAND\"",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=Pu5LKOkjHjM&vl=uk",
    "date": "2026-10-27",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793109189782-3",
    "slug": "did-mei-nagano-and-kei-tanaka-confirm-their",
    "title": "DID MEI NAGANO AND KEI TANAKA CONFIRM THEIR ...",
    "summary": "Japanese actor Kentaro Sakaguchi has been swept up in a love-triangle scandal involving top actress Mei Nagano, acording to a news reported by Shūkan Bunshun ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/filipinosingermanyfb/posts/%EF%B8%8F-fact-check-did-mei-nagano-and-kei-tanaka-confirm-their-relationship-heres-what/1585919466907107/",
    "date": "2026-10-27",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793109189935-4",
    "slug": "intro-for-october-26-2026",
    "title": "Intro for October 26, 2026",
    "summary": "I just posted about these two last week - two of Korea's most enduring actors working together for the first time in Netflix's upcoming Tantara. For Song ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "laineygossip.com",
    "sourceUrl": "https://www.laineygossip.com/netflix-celebrates-ten-years-of-netflix-in-korea-with-party-that-was-organised-like-a-festival/",
    "date": "23 hours ago",
    "image": "https://storage.ghost.io/c/7e/6e/7e6e3b5c-d911-4df2-9db3-413ceb2beb4c/content/images/size/w1200/2026/10/possible-love-open-26oct26.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793109190196-5",
    "slug": "korean-actresses-who-are-proud-mothers-claudiakim",
    "title": "Korean Actresses Who Are Proud Mothers✨ #claudiakim ...",
    "summary": "In this video, we honor 12 legendary actors whose careers are beautifully intertwined with unforgettable portrayals of parental love, pain, and resilience the ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61566897934418/posts/korean-actresses-who-are-proud-mothers-claudiakim-leeyoungae-kangsora-leeboyoung/122264778842563264/",
    "date": "2026-10-27",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793109190358-6",
    "slug": "kim-ji-won-from-k-pop-trainee-to-k-drama-star",
    "title": "KIM JI-WON: FROM K-POP TRAINEE TO K-DRAMA STAR ...",
    "summary": "Kim Ji Won is starring … she leads as Gye Su Jeong, a fearless, highly skilled surgeon exposing deep-seated hospital corruption.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DezM3rBgSwG/",
    "date": "2026-10-27",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793026048959-1",
    "slug": "there-isnt-rumor-its-all-truemovie-my-love-from-the",
    "title": "There isn't rumor 🥴its all true🤣🥰🥴Movie My love from the ...",
    "summary": "This video presents a series of rumored romantic relationships involving popular South Korean celebrities. V and Jennie or Lee Min-ho and Song Hye-kyo, ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/aryenty/posts/there-isnt-rumor-its-all-truemovie-my-love-from-the-star%EF%B8%8Fmy-favourite-actress-ko/10249228069619675/",
    "date": "2026-10-26",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793026049419-2",
    "slug": "hyun-bin",
    "title": "Hyun Bin",
    "summary": "Kim Tae-pyung (Korean: 김태평 ; born September 25, 1982), better known by his stage name Hyun Bin (현빈 ), is a South Korean actor.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Hyun_Bin",
    "date": "3 days ago",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Hyun_Bin_at_the_2024_Toronto_International_Film_Festival_2_%28cropped%29.jpg/960px-Hyun_Bin_at_the_2024_Toronto_International_Film_Festival_2_%28cropped%29.jpg?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793026049860-3",
    "slug": "actress-sparks-heated-debate-by-talking-about-her-boy",
    "title": "Actress Sparks Heated Debate By Talking About Her Boy ...",
    "summary": "This post reports on a celebrity scandal involving a Korean actor. He is accused of having an affair, which allegedly caused his family to break up.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/actress-sparks-heated-debate-by-talking-about-her-boy-group-member-ex-boyfriend/1165626512791768/",
    "date": "2026-10-26",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1793026050067-4",
    "slug": "gossip-news-pictures-and-videos",
    "title": "Gossip News, Pictures, and Videos",
    "summary": "Kristi Noem Files for Divorce From Bryon Noem 6 Months After Photo Scandal.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "eonline.com",
    "sourceUrl": "https://www.eonline.com/news/gossip",
    "date": "5 days ago",
    "image": "https://akns-images.eonline.com/eol_images/Entire_Site/2020330/rs_112x112-200430123021-112X112-e-logo.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793026051336-5",
    "slug": "south-korean-firms-debut-plunge-adds-to-investor",
    "title": "South Korean firm's debut plunge adds to investor ...",
    "summary": "A 32% drop in shares of South Korea's Elice Group ​on Tuesday renewed investor concerns about the sustainability and the payoff cycle for the vast amount of ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "reuters.com",
    "sourceUrl": "https://www.reuters.com/world/asia-pacific/south-korean-ai-data-centre-firm-elice-shares-tumble-ipo-debut-2026-10-20/",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1793026051676-6",
    "slug": "netflix-k-drama-news-and-new-releases",
    "title": "Netflix K-Drama News and New Releases",
    "summary": "'Tantara' Netflix Period K-Drama Series Officially Confirmed for December 2026 Release ... Song Hye Kyo and Gong Yoo team up to conquer the music business in a ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "whats-on-netflix.com",
    "sourceUrl": "https://www.whats-on-netflix.com/news/k-dramas/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792932894449-1",
    "slug": "most-painful-korean-celebrity-deaths-kdrama",
    "title": "Most Painful Korean Celebrity Deaths. #kdrama",
    "summary": "Specific allegations mentioned include Kim Sae-ron being found guilty of sexual assault, and Lee Seo-won being accused of sexual assault.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61566168023726/videos/most-painful-korean-celebrity-deaths-kdrama/1742351706834600/",
    "date": "2026-10-25",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792932895727-2",
    "slug": "sbs-drama-excluded-kim-soo-hyuns-return-uncertain",
    "title": "SBS Drama Excluded: Kim Soo-hyun's Return Uncertain ...",
    "summary": "Hallyu star Kim Soo-hyun faced immense hardship after being falsely accused of dating late child actor Kim Sae-ron during her minority.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "chosun.com",
    "sourceUrl": "https://www.chosun.com/english/kpop-culture-en/2026/10/20/N47PIGJ7GRBWPDH7BVWM3LG2XI/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792932896707-3",
    "slug": "kim-jong-un-why-do-rumours-about-his-death-keep",
    "title": "Kim Jong Un: Why do rumours about his death keep ...",
    "summary": "Kim Jong Un has appeared in North Korean state media looking remarkably healthy for a man rumoured to have died from a brain haemorrhage.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "bbc.com",
    "sourceUrl": "https://www.bbc.com/news/articles/cmvg6qv1jdydo",
    "date": "5 days ago",
    "image": "https://ichef.bbci.co.uk/news/1024/branded_news/1f2b/live/cb87ca70-cc75-11f1-baeb-8d65d4bcd7ab.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792932897000-4",
    "slug": "5-k-dramas-taking-over-october-2026-if-youre-looking-for",
    "title": "5 K-Dramas Taking Over October 2026 If you're looking for ...",
    "summary": "October 5, 2026 – Between Steps | Disney+ 📅 October 7, 2026 – Merry Berry Love | Disney+ 📅 October 9, 2026 – Take Charge of My Heart | Netflix",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/De6SAtfEh_O/",
    "date": "4 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792932897409-5",
    "slug": "upcoming-korean-dramas-in-november-2026",
    "title": "Upcoming Korean dramas in November 2026",
    "summary": "2026: - THE REMARRIED EMPRESS (4 Nov) - HAPPY ANDING (6 Nov) - ONE OF A KIND ROMANCE (9 Nov) - WHAT A BOSS WANTS (11 Nov) - SWORD & SILENCE (14 Nov) - CRASH 2 ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/5183196318406087/posts/29144901825142201/",
    "date": "2026-10-25",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792932897583-6",
    "slug": "new-on-hulu-and-disney-in-november-2026",
    "title": "New on Hulu and Disney+ in November 2026",
    "summary": "Dropping that same day on Disney+ and Hulu is “The Remarried Empress,” a live-action K-drama adaptation of the wildly popular webtoon about an empress who ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tomsguide.com",
    "sourceUrl": "https://www.tomsguide.com/entertainment/hulu/new-on-hulu-and-disney-in-november-2026-all-the-new-shows-and-movies-to-watch",
    "date": "2 hours ago",
    "image": "https://cdn.mos.cms.futurecdn.net/t8kVD5P8GzefdNnLYezuGY-2000-80.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792844703987-1",
    "slug": "singing-dancing-and-getting-dumped-by-ai-on-korean-tv",
    "title": "Singing, Dancing and Getting Dumped by A.I. on Korean TV",
    "summary": "Three celebrities date artificial intelligence avatars on a reality show made in South Korea, where A.I. is hugely popular.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "nytimes.com",
    "sourceUrl": "https://www.nytimes.com/2026/10/18/world/asia/korea-ai-dating-show.html",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792844704425-2",
    "slug": "suggest-me-some-good-romantic-k-dramas-released-in-2026",
    "title": "Suggest me some good romantic K-dramas released in 2026",
    "summary": "Merry Berry Love (jdrama/kdrama cross over on disney+). Make Me Tingle (risqué topic with CEO of sex toy company but very well done so far). No_Associate1514.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1xccmpj/suggest_me_some_good_romantic_kdramas_released_in/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792844704616-3",
    "slug": "ji-chang-wook-got-his-big-break-10-days-before-filming",
    "title": "Ji Chang-wook Got His Big Break 10 Days Before Filming. ...",
    "summary": "No. 2 on Disney+ worldwide. Upcoming Korean Dramas Release In November 2026 … 12 Upcoming Kdramas | NOVEMBER 2026🫰Watch. NEW K-DRAMAS NETFLIX, DISNEY+ & MORE",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=kqB5-bpHh08&vl=it",
    "date": "13 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792844705504-4",
    "slug": "jichangwooks-upcoming-dramas-from-2023-to-2026",
    "title": "Jichangwook's upcoming dramas from 2023 to 2026",
    "summary": "Merry Berry Love is an upcoming romantic comedy series starring Ji Chang Wook and Mio Imada, set to premiere on Disney+ in 2026. The show follows a struggling ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/790465409314477/posts/1720675219626820/",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792844705809-5",
    "slug": "what-to-watch-movies-and-shows-to-watch",
    "title": "What to Watch | Movies & Shows to Watch",
    "summary": "Discover the best movies and shows to watch on Disney+. Explore top picks, new releases, and fan favorites all in one place.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "disneyplus.com",
    "sourceUrl": "https://www.disneyplus.com/explore/what-to-watch",
    "date": "5 hours ago",
    "image": "https://static-assets.bamgrid.com/product/disneyplus/images/share-default.8bf3102623e935e7bc126df36b956b98.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792844706535-6",
    "slug": "popular-actress-confesses-her-love-for-a-k-pop-idol",
    "title": "Popular Actress Confesses Her Love For A K-Pop Idol ...",
    "summary": "It highlights specific pairings like V and Jennie or Lee Min-ho and Song Hye-kyo, catering to fans interested in celebrity gossip and dating news",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/popular-actress-confesses-her-love-for-a-k-pop-idol-despite-being-in-a-relations/1164799489541137/",
    "date": "2026-10-24",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792760512816-1",
    "slug": "korean-actor-gets-sued-for-hundreds-of-millions-in",
    "title": "Korean Actor Gets Sued For Hundreds Of Millions In ...",
    "summary": "Korean actor Kim Soo Hyun is reportedly facing a wave of lawsuits from advertisers, with claims totaling approximately 3 billion won (around $2.1 million USD). ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/korean-actor-gets-sued-for-hundreds-of-millions-in-shocking-case/1163233579697728/",
    "date": "2026-10-23",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792760513041-2",
    "slug": "do-you-agree-if-we-say-chinese-is-one-of-country-produce",
    "title": "Do you agree, if we say Chinese is one of country produce ...",
    "summary": "This video features a fan discussion comparing the beauty of two popular Korean actors, Zhang Ling He and Song WeiLong. The creator poses a question to the ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61562744665921/videos/do-you-agree-if-we-say-chinese-is-one-of-country-produce-many-beautiful-and-hand/1806233387327193/",
    "date": "2026-10-23",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792760514013-3",
    "slug": "top-12-upcoming-kdramas-november-2026watch",
    "title": "🚨TOP 12 Upcoming Kdramas | NOVEMBER 2026🫰Watch ...",
    "summary": "November is bringing new releases. Netflix Korean dramas, Disney Plus Korean dramas 🚨TOP 12 Upcoming Kdramas | NOVEMBER 2026🫰Watch",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=0CzTB-MjyIc",
    "date": "2026-10-23",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792760514858-4",
    "slug": "november-2026-k-dramas-are-coming-k",
    "title": "NOVEMBER 2026 K-DRAMAS ARE COMING! 🇰🇷✨ K ...",
    "summary": "The post announces the premiere date is November 4, 2026, and notes that the show is available for streaming on Disney+ and Hulu. Drama name - The Remarried ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61560672879870/videos/-november-2026-k-dramas-are-coming-k-drama-lovers-get-ready-november-is-bringing/1645919790544922/",
    "date": "2026-10-23",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792760515842-5",
    "slug": "from-undercover-investigations-and-medical-conspiracies",
    "title": "From undercover investigations and medical conspiracies ...",
    "summary": "Check out the full list of new Korean dramas coming out October 2026 here: October 1: Your Personal Taxi October 5: Between Steps October 6: kiDnap GAME ( ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DexF_SHgcEl/",
    "date": "2026-10-23",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792760516099-6",
    "slug": "8-new-k-dramas-in-october-2026-to-add-to-your-watch-list",
    "title": "8 New K-Dramas In October 2026 To Add To Your Watch List",
    "summary": "8 New Korean Dramas Coming Out In October 2026 To Add To Your Watch List ; October 5, 2026 · ENA, Disney+ · Monday & Tuesday, 22:00 ; October 9, 2026 · SBS · Friday & ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "inkistyle.com",
    "sourceUrl": "https://inkistyle.com/new-korean-dramas-october-2026/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792675389986-1",
    "slug": "eighth-army-hosts-2026-best-medic-competition-at-camp",
    "title": "Eighth Army Hosts 2026 Best Medic Competition at Camp ...",
    "summary": "CAMP HUMPHREYS, South Korea — Eighth Army began its annual Best Medic Competition here Oct. 5, 2026, testing Soldiers from various medical military ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "army.mil",
    "sourceUrl": "https://www.army.mil/article-amp/296273/eighth_army_hosts_2026_best_medic_competition_at_camp_humphreys",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792675390519-2",
    "slug": "kpop-demon-hunters-ejae-weds-samuel-kim-in-seoul-but",
    "title": "KPop Demon Hunters' Ejae weds Samuel Kim in Seoul, but ...",
    "summary": "KPop Demon Hunters, recently tied the knot with her long-time partner, Samuel Kim, on October 17.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "scmp.com",
    "sourceUrl": "https://www.scmp.com/magazines/style/people/celebrities/article/3371638/kpop-demon-hunters-ejae-weds-samuel-kim-seoul-what-do-we-know-about-him",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792675390640-3",
    "slug": "north-korea-bbc-news",
    "title": "North Korea - BBC News",
    "summary": "Seoul summons Ukraine envoy over North Korean prisoner-of-war row. Last week Zelensky revealed Ukraine had sent two captured North Koreans to South Korea - ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "bbc.com",
    "sourceUrl": "https://www.bbc.com/news/topics/cywd23g0gz5t",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792675390850-4",
    "slug": "every-new-k-drama-coming-to-netflix-prime-video-and-disney",
    "title": "Every New K-Drama Coming To Netflix, Prime Video, And Disney+ ...",
    "summary": "Every New K-Drama Coming To Netflix, Prime Video, And Disney+ In June 2026 - Read More Here!",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/adultswholovecartoons/posts/every-new-k-drama-coming-to-netflix-prime-video-and-disney-in-june-2026-read-mor/1448937343946615/",
    "date": "May 25, 2026",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792675391084-5",
    "slug": "disney-2026-drama-lineup-teaser-rkdrama-reddit",
    "title": "Disney+ '2026 Drama Lineup' Teaser : r/KDRAMA - Reddit",
    "summary": "Comments Section · Bloody Flower (not shown in the Disney+ Singapore lineup, but featured in the Disney+ Korea lineup) · In Your Radiant Season.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/KDRAMA/comments/1qjgcm8/disney_2026_drama_lineup_teaser/",
    "date": "Jan 22, 2026",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792675391230-6",
    "slug": "upcoming-k-dramas-releasing-in-september-2026-lifestyle-asia",
    "title": "Upcoming K-dramas releasing in September 2026 - Lifestyle Asia",
    "summary": "September 2026 brings another exciting lineup of Korean dramas across Disney+, Netflix and Prime Video. ... The series is set to premiere on ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "lifestyleasia.com",
    "sourceUrl": "https://www.lifestyleasia.com/ind/entertainment/streaming/upcoming-k-dramas-september-2026/",
    "date": "Sep 1, 2026",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792588956993-1",
    "slug": "k-drama-fans-react-to-public-humiliation-story",
    "title": "K-Drama fans react to public humiliation story",
    "summary": "Kim Soo-hyun's fanbase is facing significant backlash after allegedly mocking the late actress Kim Sae-ron. Reports indicate that some fans posted disrespectful ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/696863029903952/posts/1131397973117120/",
    "date": "2026-10-21",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792588957269-2",
    "slug": "korean-star-sparks-anger-by-carrying-photos-of-his-ex",
    "title": "Korean Star Sparks Anger By Carrying Photos Of His Ex",
    "summary": "Recently, actress Koo Hye Sun made a lengthy Instagram post slamming her ex-husband, actor Ahn Jae Hyun, for using their divorce as entertainment. She expressed ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/korean-star-sparks-anger-by-carrying-photos-of-his-ex-girlfriend/1160612326626520/",
    "date": "2026-10-21",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792588957416-3",
    "slug": "e-news-celebrity-news-photos-and-video",
    "title": "E! News: Celebrity News, Photos and Video",
    "summary": "E! Online delivers breaking entertainment news, celebrity updates, red carpet and award show coverage, fashion trends, and the latest in TV and movies.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "eonline.com",
    "sourceUrl": "https://www.eonline.com/",
    "date": "1 day ago",
    "image": "https://akns-images.eonline.com/eol_images/Entire_Site/2020330/rs_112x112-200430123021-112X112-e-logo.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792588957761-4",
    "slug": "entertainment-english-section-the-chosun-daily",
    "title": "Entertainment+ English Section - The Chosun Daily",
    "summary": "Entertainment+ Secion - The Chosun Daily is an English-language news website that provides a selection of articles from The Chosunilbo, a major Korean ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "chosun.com",
    "sourceUrl": "https://www.chosun.com/english/kpop-culture-en/",
    "date": "3 hours ago",
    "image": "https://www.chosun.com/pf/resources/images/thumb_meta.png?d=2413",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792588958090-5",
    "slug": "kim-ji-won-the-unstoppable-korean-actress-taking-over",
    "title": "Kim Ji Won: The Unstoppable Korean Actress Taking Over ...",
    "summary": "In this article, we will delve into the fascinating life and career of Kim Ji Won, exploring her early life, rise to fame, and the remarkable accomplishments ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "staging.elkford.ca",
    "sourceUrl": "https://staging.elkford.ca/kim-ji-won-the-unstoppable-korean-actress-taking-over-the-screen",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792588958520-6",
    "slug": "pop-culture-news-updates-on-music-movies-tv-and",
    "title": "Pop Culture News: Updates on Music, Movies, TV and ...",
    "summary": "The latest news on all-things popular culture. Get updates on the icons of pop culture, including celebrities, musicians, social media influencers and more.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "nbcnews.com",
    "sourceUrl": "https://www.nbcnews.com/pop-culture/pop-culture-news",
    "date": "21 hours ago",
    "image": "https://media1.s-nbcnews.com/j/newscms/2020_27/3393326/culture-matters_dfcfcfcb5559c96e3677d3339926baca.nbcnews-fp-1200-630.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792502083795-1",
    "slug": "actress-selma-blair-faces-additional-charges-for-assault",
    "title": "Actress Selma Blair faces additional charges for assault ...",
    "summary": "The Legally Blonde actress faces two counts of assault for allegedly kicking a police officer and a nurse after allegedly attacking attendants on a flight.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "bbc.com",
    "sourceUrl": "https://www.bbc.com/news/articles/ck86zje2z4pwo",
    "date": "7 days ago",
    "image": "https://ichef.bbci.co.uk/news/1024/branded_news/1604/live/01ecf900-c74e-11f1-b4d5-87f9c6c95a29.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792502084036-2",
    "slug": "korean-actress-kim-yong-ji-announces-shes-now-married",
    "title": "Korean actress Kim Yong Ji announces she's now married",
    "summary": "According to several Korean media outlets, Kim Yong Ji exchanged vows with her Japanese non-celebrity partner in an intimate outdoor ceremony on October 11.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "pep.ph",
    "sourceUrl": "https://www.pep.ph/news/foreign/194239/kim-yong-ji-now-married-a5132-20261015",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792502087075-3",
    "slug": "celebrity-news",
    "title": "Celebrity News",
    "summary": "From the latest celebrity news and gossip to older articles, you\\'ll find everything you could ever want here; start reading now.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "femalefirst.co.uk",
    "sourceUrl": "https://www.femalefirst.co.uk/celebrity/?playVideo=2&page=2",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792502087777-4",
    "slug": "these-are-the-most-anticipated-kdramas-of-q4october",
    "title": "These are the MOST anticipated #kdramas of Q4(October- ...",
    "summary": "... 2026-k-drama-releases. October K-Drama New Releases: 10/01: Your Personal Taxi on Netflix 10/05: Between Steps on Disney+ 10/06: Kidnap Game on Viu 10/07 ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DepIeQjIvw5/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792502088105-5",
    "slug": "4-disney-k-dramas-you-cant-miss-in-october-2026",
    "title": "4 Disney+ K-Dramas You Can't Miss in October 2026🍿✨",
    "summary": "4 Korean dramas bring something exciting to your October watchlist! 4 Disney+ K-Dramas You Can't Miss in October 2026🍿✨. Upcoming Korean Dramas on Netflix",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=zb8ULiK8Z8c",
    "date": "2026-10-20",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792502088925-6",
    "slug": "new-k-drama-releases-of-the-week-october-19-25",
    "title": "New K-drama releases of the week (October 19-25)",
    "summary": "Final Table, Love in Disguise, Doctor X and Make Me Tingle are new K-drama releases of the week (October 19-25, 2026) on OTT to look forward to.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "gqindia.com",
    "sourceUrl": "https://www.gqindia.com/content/new-k-drama-releases-of-the-week-october-19-25-14-new-korean-dramas-streaming-on-netflix-and-more",
    "date": "6 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792422819655-1",
    "slug": "us-actress-selma-blair-accused-of-assault-after-incident",
    "title": "US actress Selma Blair accused of assault after incident ...",
    "summary": "US actress Selma Blair has been issued with a summons accusing her of assault after she allegedly attacked attendants on a plane, officials say.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "bbc.com",
    "sourceUrl": "https://www.bbc.com/news/articles/cw80z7edrk80o",
    "date": "6 days ago",
    "image": "https://ichef.bbci.co.uk/news/1024/branded_news/b1cb/live/862b16a0-c6bf-11f1-a64c-550be9e3c66b.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792422820907-2",
    "slug": "the-guilfoyle-scandals-finally-caught-up-with-her",
    "title": "The Guilfoyle Scandals Finally Caught Up With Her",
    "summary": "Kimberly Guilfoyle, the embattled US ambassador to Greece, resigned from her post Tuesday amid multiple alleged instances of corruption.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "motherjones.com",
    "sourceUrl": "https://www.motherjones.com/politics/2026/10/the-white-house-asks-scandal-ridden-kimberly-guilfoyle-to-resign/",
    "date": "6 days ago",
    "image": "https://www.motherjones.com/wp-content/uploads/2026/10/Kimberly-guilfoyle_trump_at-white-house_2000.jpg?w=1200&amp;h=630&amp;crop=1",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792422821708-3",
    "slug": "friends-and-co-stars-pay-tribute-to-sweetheart-breaking",
    "title": "Friends and co-stars pay tribute to 'sweetheart' Breaking ...",
    "summary": "US actor RJ Mitte, best known for his role as the defiant son of drug kingpin Walter White in the drama series Breaking Bad, has died at the age of 34.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=_NSPhuBB5U4",
    "date": "2026-10-19",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792422822561-4",
    "slug": "justice-department-announces-coordinated-actions-to",
    "title": "Justice Department Announces Coordinated Actions to ...",
    "summary": "Justice Department Announces Coordinated Actions to Combat North Korean Remote IT Worker Schemes Affecting More than 70 U.S. Companies. Tuesday, October 13, ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "justice.gov",
    "sourceUrl": "https://www.justice.gov/opa/pr/justice-department-announces-coordinated-actions-combat-north-korean-remote-it-worker",
    "date": "6 days ago",
    "image": "https://www.justice.gov/themes/custom/usdoj_uswds/images/metatag-image--press-release.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792422822706-5",
    "slug": "new-2026-asian-dramas-on-netflix-disneyhulu-and",
    "title": "New 2026 Asian dramas on Netflix, Disney/Hulu, and ...",
    "summary": "The video presents a preview of seven highly anticipated Korean dramas scheduled for release in 2026. A narrator details the plots, genres, and star- studded ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/1610440892464577/posts/3561886893986624/",
    "date": "2026-10-19",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792422822950-6",
    "slug": "14-most-anticipated-korean-dramas-airing-in-october-2026",
    "title": "14 Most Anticipated Korean Dramas Airing in October 2026",
    "summary": "Between Steps (Disney+) • 6/10 — Kidnap Game (Channel A • Viu) • 7/10 — Merry Berry Love (Disney+ • Hulu) • 9/10 — Doctor X (SBS • Netflix) • 9/10 ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=cxH0KALtdNg",
    "date": "5/10",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792326269618-1",
    "slug": "dating-rumors-about-the-stars-of-netflixs-a-different-world",
    "title": "Dating rumors about the stars of Netflix's A Different World ...",
    "summary": "This video presents a series of rumored romantic relationships involving popular South Korean celebrities from the drama and music industries. It highlights ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Bossip/posts/dating-rumors-about-the-stars-of-netflixs-a-different-world-are-only-getting-lou/1632826681543658/",
    "date": "2026-10-18",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792326270025-2",
    "slug": "celebrity-gossip-lifestyle-fashion-and-beauty-news-from",
    "title": "Celebrity Gossip, Lifestyle, Fashion & Beauty News From ...",
    "summary": "Val Chmerkovskiy has been temporarily suspended from Dancing with the Stars after sharing an offensive post on social media. The 40-year-old ballroom dancer - ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "femalefirst.co.uk",
    "sourceUrl": "https://www.femalefirst.co.uk/",
    "date": "4 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792326270889-3",
    "slug": "seeing-his-ex-elsa-pataky-revealed-his-sadness",
    "title": "Seeing his ex Elsa Pataky revealed his sadness...",
    "summary": "This celebrity gossip video details the historical romantic relationship between Elsa Pataky and Adrien Brody, mentioning that Brody gifted her a castle during ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/upsoclcelebs/videos/this-was-the-worst-red-carpet-for-adrien-brody/2535045160329783/",
    "date": "2026-10-18",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792326272293-4",
    "slug": "k-dramas-to-watch-october-to-december-2026",
    "title": "K-dramas to watch October to December 2026",
    "summary": "K-Drama: The King: Eternal Monarch Comedy: Ang Pangarap Kong Holdap Kids & Family: Over The Moon Action: Netflix and Disney+ have revealed their lineup of ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/TatlerPhilippines/posts/ready-for-your-next-binge-a-packed-lineup-of-romance-legal-drama-and-historical-/1548457670656645/",
    "date": "2026-10-18",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792326272465-5",
    "slug": "hulu-on-reels",
    "title": "Hulu on Reels",
    "summary": "\"The Remarried Empress,\" upcoming Korean drama series, \"The Remarried Empress.\" it is available for streaming on Disney Plus on November 4th.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/hulu/videos/2049276099039040/",
    "date": "2026-10-18",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792326273663-6",
    "slug": "korean-drama",
    "title": "Korean Drama",
    "summary": "K-Dramas 'Temperature of Love' and 'Remember' Coming to Netflix in October 2026. Disney+ and Hulu November",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/interest/in0000209/",
    "date": "14 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792238182518-1",
    "slug": "12-k-drama-actors-who-unexpectedly-found-love-on-set",
    "title": "12 K-Drama Actors Who Unexpectedly Found Love on Set",
    "summary": "Lee Sung-kyung and Nam-ju Hyuk, Weightlifting Fairy Kim Bak-ju. Jun-yol and Hyeri became one of the most beloved days ago. Korea Gossip Daily 1 week ago. ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "dailymotion.com",
    "sourceUrl": "https://www.dailymotion.com/video/xbmcggu",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792238182859-2",
    "slug": "honorary-reporters",
    "title": "Honorary Reporters",
    "summary": "Honorary Reporters: Korea.net : The official website of the Republic of Korea. NEWS FOCUS Policies Business Sci/Tech. Sports People Opinion Korea in photos. ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "korea.net",
    "sourceUrl": "https://www.korea.net/NewsFocus/HonoraryReporters",
    "date": "4 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792238183697-3",
    "slug": "why-are-new-korean-dramas-not-available-on-netflix",
    "title": "Why are new Korean dramas not available on Netflix?",
    "summary": "The image shows a news headline about Netflix cancelling five new 2025 K-dramas. A photo of two people in traditional Korean clothing is below the headline. The ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/netflixkoreanseries/posts/40453268264272687/",
    "date": "2026-10-17",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792238183931-4",
    "slug": "disney-synopsis-lee-yoo-bin-ji-chang",
    "title": "Disney+ Synopsis: Lee Yoo-bin (Ji Chang- ...",
    "summary": "Merry Berry Love (2026) Genre: Romantic Comedy, Romance, Drama Premiere: October 7, 2026 Streaming: Disney+ Synopsis: Lee Yoo-bin (Ji Chang-wook), ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Deerk8UoXAe/",
    "date": "2026-10-17",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792238184337-5",
    "slug": "moving-south-korean-tv-series",
    "title": "Moving (South Korean TV series)",
    "summary": "In November 2024, it was announced that production of a second season had begun, with an aim to release sometime in 2026. Moving. The Korean logo of the series ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Moving_(South_Korean_TV_series)",
    "date": "2 days ago",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Moving_%28South_Korean_TV_series%29_logo.svg/1280px-Moving_%28South_Korean_TV_series%29_logo.svg.png?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792238184709-6",
    "slug": "insidious-out-of-the-further-fullmovie-online-4khd-free-tv",
    "title": "\"Insidious: Out of the Further\" FullMovie Online 4KHD! Free TV ...",
    "summary": "2026 is in the future. No movies released in 2026 have been evaluated yet. ○ Predictions are unreliable, as box-office performance depends on content, ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "mooreok.govbuilt.com",
    "sourceUrl": "https://mooreok.govbuilt.com/document%2FAttachments%2F639276665038228799.pdf",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792155496155-1",
    "slug": "peoplecom-celebrity-news-exclusives-photos-and-videos",
    "title": "People.com | Celebrity News, Exclusives, Photos and Videos",
    "summary": "Val Chmerkovskiy Apologizes to DWTS Judge Carrie Ann Inaba for Referencing Will Smith's Oscar Slap in Response to Her Criticism of Jenna Johnson.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "people.com",
    "sourceUrl": "https://people.com/",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792155496409-2",
    "slug": "do-you-think-any-of-the-bts-members-would-date-a-non",
    "title": "do you think any of the bts members would date a non ...",
    "summary": "this isn’t made to pry into their lives or theorize on who they are specifically dating, but i’ve always been curious about super famous people ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/ARMYNeutral/comments/1x6ljen/do_you_think_any_of_the_bts_members_would_date_a/",
    "date": "2026-10-16",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792155496578-3",
    "slug": "latest-entertainment-news-and-headlines-top-stories-today",
    "title": "Latest Entertainment News & Headlines, Top Stories Today",
    "summary": "actress Hilary Swank, 52, pregnant with third child. K-actors Ha Jung-woo, South Korean actor Ha Jung-woo (left) and actress Cha Jung-won",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "straitstimes.com",
    "sourceUrl": "https://www.straitstimes.com/life/entertainment",
    "date": "2 days ago",
    "image": "https://www.straitstimes.com/og/st-bg-1200x630.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792155497537-4",
    "slug": "cbs-news-breaking-news-top-stories-and-exclusive-coverage",
    "title": "CBS News | Breaking News, Top Stories & Exclusive Coverage",
    "summary": "Stay informed on today's latest breaking news and exclusive scoops from CBS News. Follow current events in the U.S. and around the world, ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "cbsnews.com",
    "sourceUrl": "https://www.cbsnews.com/",
    "date": "3 hours ago",
    "image": "https://assets1.cbsnewsstatic.com/hub/i/2022/01/22/4fc70efe-a2d7-4eb3-8f23-05db514ef3bb/news-slate-stream.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792155497848-5",
    "slug": "new-releases-on-disney-in-september-2026",
    "title": "New Releases on Disney+ In September 2026",
    "summary": "Discover latest releases on Disney+, Hulu this September 2026, including Star Wars: The Mandalorian and Grogu, plus new seasons of Chad Powers, Futurama, ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "disneyplus.com",
    "sourceUrl": "https://www.disneyplus.com/en-sg/explore/articles/new-to-disney-plus",
    "date": "3 days ago",
    "image": "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/AE2F28B760CAC7E17B53DD6C246DE0F8BF0EC20CCD37BCAE1DAC7040E09A0C60/scale?format=webp&amp;width=1200",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792155499651-6",
    "slug": "watch-mirzapur-the-movie-fullmovie-online-4khd-free",
    "title": "*Watch » \"Mirzapur: The Movie\" FullMovie Online 4KHD! Free ...",
    "summary": "Mirzapur: The MovieMovie(2026)—a large-scale mythological action film (Netflix, Amazon Prime, Disney+) now dominate.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "milwaukie.govbuilt.com",
    "sourceUrl": "https://milwaukie.govbuilt.com/document/Report%20A%20Tree%20Concern/639277070624020102.pdf",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792069302765-1",
    "slug": "ssamkkura-spotted-in-new-york-for-android-commercial",
    "title": "Ssamkkura spotted in New York for Android commercial",
    "summary": "After Chaewon's cheating scandal, ssamkkura divorced couple was spotted in New York and will be appearing together in a commercial for Android.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/cooooorn89/posts/remember-this-divorced-couple-after-chaewons-cheating-scandal-ssamkkura-divorced/1805430040694419/",
    "date": "2026-10-15",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792069302971-2",
    "slug": "kiran-rao-has-expressed-her-love-for-korean-dramas-and",
    "title": "Kiran Rao has expressed her love for Korean dramas and ...",
    "summary": "Kiran Rao has expressed her love for Korean dramas and revealed her interest in remaking one. Korean Dramas Declined by Actors",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/HungamaExpress/posts/kiran-rao-has-expressed-her-love-for-korean-dramas-and-revealed-her-interest-in-/1154278180596592/",
    "date": "2026-10-15",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792069303101-3",
    "slug": "park-geun-hye-biography-facts-and-impeachment",
    "title": "Park Geun-Hye | Biography, Facts, & Impeachment",
    "summary": "In 2016, a scandal involving Park and a close friend, Choi Soon-Sil, led to Park's impeachment by the National Assembly. including abuse of power.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "britannica.com",
    "sourceUrl": "https://www.britannica.com/biography/Park-Geun-Hye",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1792069303235-4",
    "slug": "k-pop-news-and-reviews",
    "title": "K-Pop News & Reviews",
    "summary": "The latest K-pop coverage — Korean artist news, album releases, concerts, chart updates and features on the global K-pop industry.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "koreajoongangdaily.com",
    "sourceUrl": "https://www.koreajoongangdaily.com/entertainment/k-pop",
    "date": "1 hour ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792069303868-5",
    "slug": "forget-squid-game-netflix-is-officially-entering-a-new-k",
    "title": "Forget Squid Game, Netflix Is Officially Entering A New K ...",
    "summary": "Plus, with numerous Netflix originals still on the horizon, 2026 seems to be one of the best years for K-dramas in recent memory. Regardless, Netflix isn't ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "screenrant.com",
    "sourceUrl": "https://screenrant.com/netflix-k-dramas-streaming-success-october-2026/",
    "date": "14 hours ago",
    "image": "https://static0.srcdn.com/wordpress/wp-content/uploads/2026/10/lee-jung-jae-in-squid-game-2x4.jpg?w=1600&amp;h=900&amp;fit=crop",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1792069304531-6",
    "slug": "heart-of-the-beast-fullmovie-online-4khd-free-available",
    "title": "\"Heart of the Beast\" FullMovie Online 4KHD! Free Available ...",
    "summary": "Welcome to the official project space dedicated to Heart of the Beast𝙼𝚘𝚟𝚒𝚎(2026)—a large-scale mythological action film that explores the beginning of ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "shermancountyks.gov",
    "sourceUrl": "https://www.shermancountyks.gov/document/Attachments/639276381591768647.pdf",
    "date": "6 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791983769680-1",
    "slug": "south-korean-fa-condemns-personal-attacks-as-rift",
    "title": "South Korean FA condemns 'personal attacks' as rift ...",
    "summary": "South Korea's football association has told fans to stop \"excessive personal attacks\", warning of the \"psychological burden\" it could inflict on national team ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "sports.yahoo.com",
    "sourceUrl": "https://sports.yahoo.com/articles/south-korean-fa-condemns-personal-050422670.html",
    "date": "8 hours ago",
    "image": "https://s.yimg.com/lo/mysterio/api/18ed5d35784ee897a2568d4de5901c46402e2dc97bf30f114925a2b578e752d8/lightyear_networkapi/resizefill_w768_h511%3Bquality_80%3Bformat_webp/https%3A%2F%2Fmedia.zenfs.com%2Fen%2Fafp.com%2F329a5156f587759cf3d3629d336c67e5.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791983770415-2",
    "slug": "dispatch-reports-another-celebrity-sent-the-2016-messages",
    "title": "Dispatch reports another celebrity sent the 2016 messages ...",
    "summary": "A new report has challenged evidence previously cited in allegations that actor Kim Soo Hyun dated the late Kim Sae Ron when she was underage, ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/dramasect/comments/1x4q03v/dispatch_reports_another_celebrity_sent_the_2016/",
    "date": "2026-10-14",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791983771055-3",
    "slug": "latest-news",
    "title": "Latest News",
    "summary": "Meet high-quality contents on KBS WORLD Radio in 11 languages, including news, K-pop, and online Korean-language classes. Also available are programs ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "world.kbs.co.kr",
    "sourceUrl": "https://world.kbs.co.kr/service/news_today.htm",
    "date": "4 hours ago",
    "image": "https://world.kbs.co.kr/service/common/images/kwr_profile_2021.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791983772935-4",
    "slug": "merry-berry-love-korean-drama-premieres-on-disney",
    "title": "Merry Berry Love Korean drama premieres on Disney+ ...",
    "summary": "On the first day btw😂😂😂 🍓 Merry Berry Love (2026) 📺 Genre: Romantic Comedy, Romance, Drama 📅 Premiere: October 7, 2026 📍 Streaming: ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/netflixkoreanseries/posts/40309482968651218/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791983773181-5",
    "slug": "new-movies-and-series-on-disney-uk-in-september-2026",
    "title": "New movies and series on Disney+ UK in September 2026",
    "summary": "Explore what's new on Disney+ UK this September, including The Real Rooneys, The Secret Lives of Mormon Wives season 5, Star Wars: The Mandalorian and Grogu ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "disneyplus.com",
    "sourceUrl": "https://www.disneyplus.com/en-gb/explore/articles/new-to-disney-plus",
    "date": "6 days ago",
    "image": "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/AE2F28B760CAC7E17B53DD6C246DE0F8BF0EC20CCD37BCAE1DAC7040E09A0C60/scale?format=webp&amp;width=1200",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791983776018-6",
    "slug": "k-pop-stars-are-taking-over-the-small-screen-a-trend",
    "title": "K-pop stars are taking over the small screen, a trend ...",
    "summary": "One of the latest examples is Itzy member Yuna, who made her small-screen acting debut earlier in the year with a cameo in “Undercover Miss Hong.” Ryujin is ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaheraldofficial/posts/k-pop-stars-are-taking-over-the-small-screen-a-trend-industry-experts-warn-could/1425990753068953/",
    "date": "2026-10-14",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791905459606-1",
    "slug": "lee-seung-gi",
    "title": "Lee Seung-gi",
    "summary": "Lee Seung-gi is a South Korean singer, actor, host, lyricist and entertainer. As one of the highest paid celebrities of South Korea and recipient of ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lee_Seung-gi",
    "date": "6 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/31/LeeSeungGi4.jpg?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail_unscaled",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791905459821-2",
    "slug": "rose-byrne-and-kelli-ohara-bond-over-a-gossip-filled",
    "title": "Rose Byrne and Kelli O'Hara Bond Over a Gossip-Filled ...",
    "summary": "Rose Byrne and Kelli O'Hara Bond Over a Gossip-Filled Dinner in “Fallen Angels” follows two wives revisiting a shared romantic history while their husbands are ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "yahoo.com",
    "sourceUrl": "https://www.yahoo.com/entertainment/tv/articles/rose-byrne-kelli-o-hara-120000778.html",
    "date": "4 hours ago",
    "image": "https://s.yimg.com/lo/mysterio/api/73d17b5a1a911df09fd19c7d8f08339fe5436551d3f6bf020e38bab68d62c76d/lightyear_networkapi/resizefill_w1200%3Bquality_80%3Bformat_webp/https%3A%2F%2Fmedia.zenfs.com%2Fen%2Fpeople_218%2F628f0bb22237c1b8360dd039dd60792e.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791905460517-3",
    "slug": "the-top-10-kdrama-actors-who-generated-the-most-buzz",
    "title": "The top 10 #KDrama actors who generated the most buzz ...",
    "summary": "Top 10 TV and OTT drama actors who Generated the Most Buzz Last Week: 1. Seo Kang Jun (“Undercover High School”) 2. Park Hyung Sik (“Buried Hearts”) 3. Hyeri (“ ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/MyDramaclip/posts/the-top-10-kdrama-actors-who-generated-the-most-buzz-this-weektop-1-leejunyoung-/1087459310794346/",
    "date": "2026-10-13",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791905460841-4",
    "slug": "what-k-dramas-are-being-released-in-november-2026",
    "title": "What K-dramas are being released in November 2026?",
    "summary": "Explore the November 2026 K-drama release schedule, from The Remarried Empress and Possible Love to Good Partner 2 and Blue Road across Netflix, Disney+ and ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "legit.ng",
    "sourceUrl": "https://www.legit.ng/entertainment/tv-shows/1735852-what-k-dramas-released-november-2026/",
    "date": "3 hours ago",
    "image": "https://cdn.legit.ng/images/1200x675/42212ef742bdf0dd.jpeg?v=1",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791905462674-5",
    "slug": "new-k-drama-releases-of-the-week-october-12-18",
    "title": "New K-drama releases of the week (October 12-18)",
    "summary": "Mafia in White, Merry Berry Love, 100 Days of Deception & Make Me Tingle are new K-drama releases of the week (October 12-18, 2026) Between Steps - Disney+ ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "gqindia.com",
    "sourceUrl": "https://www.gqindia.com/content/new-k-drama-releases-of-the-week-october-12-18-12-new-korean-dramas-streaming-on-netflix-and-more",
    "date": "8 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791905462853-6",
    "slug": "k-drama-recommendations-on-disney-rseriesph",
    "title": "K-Drama Recommendations on Disney+? : r/SeriesPH",
    "summary": "Meron kayong K-Drama recos/suggestions on Disney+? I want to try other apps besides netflix for kdramas haha been binging on Abbot and Star Wars on Disney ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/SeriesPH/comments/1x0g1dd/kdrama_recommendations_on_disney/",
    "date": "2026-10-13",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791825409906-1",
    "slug": "idol-turned-actor-who-previously-dated-an-actress-gets",
    "title": "Idol-Turned-Actor, Who Previously Dated An Actress, Gets ...",
    "summary": "Idol-Turned-Actor, Who Previously Dated An Actress, Gets Candid About Dating Within The Industry.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/idol-turned-actor-who-previously-dated-an-actress-gets-candid-about-dating-withi/1153901900630896/",
    "date": "2026-10-12",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791825410458-2",
    "slug": "north-korea-professional-research-platform-nk-pro",
    "title": "North Korea Professional Research Platform | NK PRO",
    "summary": "NK Pro offers an unparalleled suite of research tools and cutting edge analysis to provide forefront expertise on Korean Peninsula issues and the DPRK.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "nknews.org",
    "sourceUrl": "https://www.nknews.org/pro/",
    "date": "3 days ago",
    "image": "https://assets.korearisk.com/uploads/sites/4/2024/01/nkpro-home.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791825411752-3",
    "slug": "19-most-anticipated-k-drama-of-october-december-2026",
    "title": "19 Most Anticipated K-Drama of October - December 2026 ...",
    "summary": "... dramas releasing in Q4 2026 on Netflix, Disney+, SBS, and more! ✨ Which ... 19 Most Anticipated K-Drama of October - December 2026 (Netflix, Disney+ & More).",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=WKUh526A8dU",
    "date": "2026-10-12",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791825413115-4",
    "slug": "disney-australia-new-releases-in-september-2026",
    "title": "Disney+ Australia New Releases In September 2026",
    "summary": "Explore new releases on Disney+, Hulu and ESPN in September 2026, including Star Wars: The Mandalorian and Grogu, plus new seasons of Chad Powers, Futurama, ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "disneyplus.com",
    "sourceUrl": "https://www.disneyplus.com/en-au/explore/articles/new-to-disney-plus",
    "date": "6 days ago",
    "image": "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/AE2F28B760CAC7E17B53DD6C246DE0F8BF0EC20CCD37BCAE1DAC7040E09A0C60/scale?format=webp&amp;width=1200",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791825414579-5",
    "slug": "no-tricks-just-k-drama-treats-be-treated-with",
    "title": "NO TRICKS, JUST K-DRAMA TREATS! 😍 Be treated with ...",
    "summary": "Be treated with upcoming Korean dramas premiering this October 2026. YOUR PERSONAL TAXI October 1 Available on Netflix",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DeTIEtwT5_4/",
    "date": "2026-10-12",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791825414922-6",
    "slug": "byeon-woo-seoks-full-performance-of-fate-line-the-ost",
    "title": "Byeon Woo Seok's full performance of “Fate Line,” the OST ...",
    "summary": "IU and Byeon Woo Seok's scriptreading photos for upcoming drama \"Perfect Crown\" Premieres on April 3 via Disney+.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/BYNELSONADRIAN/posts/byeon-woo-seoks-full-performance-of-fate-line-the-ost-he-sang-for-his-k-drama-wi/10241334734888029/",
    "date": "2026-10-12",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791729287421-1",
    "slug": "song-joong-ki-and-yoo-ah-in-starred-together-in-the-hit",
    "title": "Song Joong-ki and Yoo Ah-in starred together in the hit ...",
    "summary": "'Sungkyungkwan Scandal' Cast Update 2021: Here's What Song Joong Ki, Park Min Young, Park Yoo Chun, and Yoo Ah In Are Up To Now. 933 reactions ·.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/AllKoreanCelebrities/posts/song-joong-ki-and-yoo-ah-in-starred-together-in-the-hit-2010-south-korean-histor/1757022083090581/",
    "date": "2026-10-11",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791729287847-2",
    "slug": "what-is-the-absolute-worst-role-your-favorite-actress-or",
    "title": "What is the absolute worst role your favorite actress or ...",
    "summary": "Who do you love ... but hate for agreeing to the part?😭",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/KDramasWorld/comments/1x07h4i/what_is_the_absolute_worst_role_your_favorite/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791729288169-3",
    "slug": "han-ji-min",
    "title": "Han Ji-min",
    "summary": "Han Ji-min (Korean: 한지민 ; born November 5, 1982) is a South Korean actress. After minor roles in All In (2003) and Dae Jang Geum (2003–2004), Han had her ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Han_Ji-min",
    "date": "3 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Han_Ji-min_in_October_2025.png?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail_unscaled",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791729288291-4",
    "slug": "mydramalist-discover-discuss-and-organize-the-best-asian",
    "title": "MyDramaList: Discover, Discuss, and Organize the Best Asian ...",
    "summary": "'Doctor Cha' actor Song Ji Ho announces marriage to Kim So Ri. Actor Song Ji Ho and singer-actress Kim So Ri are getting married! 5 days ago. 40. 4.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "mydramalist.com",
    "sourceUrl": "https://mydramalist.com/",
    "date": "23 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791729288459-5",
    "slug": "10-k-drama-collaborations-between-korean-and",
    "title": "10 K-Drama Collaborations Between Korean and ...",
    "summary": "Discover 10 of the best K-drama collaborations between Korean and Japanese actors, ranging from romance and comedy to mystery with captivating chemistry.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "aktualita.co",
    "sourceUrl": "https://aktualita.co/en/entertainment/10-k-drama-collaborations-between-korean-and-japanese-actors",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791729288587-6",
    "slug": "upcoming-korean-dramas-on-netflix-disney-and-more-in",
    "title": "Upcoming Korean dramas on Netflix, Disney, and more in ...",
    "summary": "Korean dramas premiering this October 2026. BETWEEN STEPS 📅 October 5 📱Available on Disney+ MERRY BERRY LOVE 📅 October 5 📱Available on Disney+. October 30: The ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/hallyulifeAMG/posts/no-tricks-just-k-drama-treats-be-treated-with-upcoming-korean-dramas-premiering-/1623414779798264/",
    "date": "2026-10-11",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791641398707-1",
    "slug": "south-korea-todays-latest-from-al-jazeera",
    "title": "South Korea | Today's latest from Al Jazeera",
    "summary": "Stay on top of South Korea latest developments on the ground with Al Jazeera's fact-based news, exclusive video footage, photos and updated maps.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "aljazeera.com",
    "sourceUrl": "https://www.aljazeera.com/where/south-korea/",
    "date": "1 day ago",
    "image": "https://www.aljazeera.com/images/logo_aje_social.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791641399179-2",
    "slug": "9-korean-dramas-releasing-in-october-2026-starring-kim",
    "title": "9 Korean dramas releasing in October 2026 — starring Kim ...",
    "summary": "1. Between Steps · 2. kiDnap GAME Release date: October 6 · 3. Doctor X Release date: October 9 · 4. 100 Days of Deception Release date: October 10 · 5. Make Me ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "gqindia.com",
    "sourceUrl": "https://www.gqindia.com/content/9-korean-dramas-releasing-in-october-2026-starring-kim-ji-won-ahn-hyo-seop-kim-yoo-jung-and-more",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791641399462-3",
    "slug": "upcoming-k-dramas-this-october-2026",
    "title": "Upcoming k-dramas this October 2026",
    "summary": "04 - Brewing Love (ENA/Viu) Nov. 06 - Gangnam B-Side (Disney+) Nov. 06 - Face Me (KBS2) Nov. 08 - Mr. Plankton (Netflix) Nov.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61571825696255/posts/upcoming-k-dramas-this-october-october-is-bringing-a-massive-wave-of-brand-new-r/122164468688727523/",
    "date": "2026-10-10",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791641399871-4",
    "slug": "dont-forget-these-must-watch-k-dramas-in-october",
    "title": "Don't forget these 'MUST WATCH' K-dramas in October! ...",
    "summary": "The video previews 11 new K-dramas scheduled for release in October 2026. It provides brief plot summaries, cast details, and streaming platform information ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/ZAPZEEODK/videos/dont-forget-these-must-watch-k-dramas-in-october-part-1/1155563913808386/",
    "date": "2026-10-10",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791641401695-5",
    "slug": "top-7-korean-action-short-series-on-netflix-and-disney",
    "title": "Top 7 Korean Action Short Series on Netflix and Disney+ ...",
    "summary": "CONFIRMED: 16 Must-Watch Korean Dramas in October 2026! · NEW UPCOMING MOVIES 2026 & 2027 (Trailers) · CEO Rejected 99 Princesses, Chose Poor Nanny—She Cured His ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=KFVZWvn3g5s",
    "date": "2026-10-10",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791641402645-6",
    "slug": "k-dramas-releasing-in-october-2026-doctor-x-100-days-of",
    "title": "K-dramas releasing in October 2026: Doctor X, 100 Days of ...",
    "summary": "K-drama OTT releases in October 2026: From Kim So-hyun's Between Steps and Kim Ji-won's Doctor X to Kim Yoo-jung's 100 Days of Deception and Ahn Hyo-seop's ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "livemint.com",
    "sourceUrl": "https://www.livemint.com/entertainment/kdramas-releasing-in-october-2026-doctor-x-100-days-of-deception-final-table-and-more-11791099261057.html",
    "date": "6 days ago",
    "image": "https://www.livemint.com/lm-img/img/2026/10/04/1600x900/logo/MixCollage-04-Oct-2026-01-22-PM-8971_1791100377318_Q8PI_1791100385444_Dij8_be1a5fe3-0df5-4c28-8712-cbf95b4bab5b_856w.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791557676644-1",
    "slug": "6-worst-korean-drama-scandals-from-2024-so-far",
    "title": "6 Worst Korean Drama Scandals From 2024 So Far",
    "summary": "Byeon Woo Seok and Kim Hye Yoon Compete for the Award, Their New Rankings Catch Fans' Attention! Korea Gossip Daily. 2 weeks ago.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "dailymotion.com",
    "sourceUrl": "https://www.dailymotion.com/video/xbjotem",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791557677150-2",
    "slug": "singapore-film-festival-rejects-south-korean-partys-calls-to",
    "title": "Singapore film festival rejects South Korean party's calls to ...",
    "summary": "Singapore film festival rejects South Korean party's calls to drop The Assassin(s). Organisers said the political thriller will open the festival amid growing ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "scmp.com",
    "sourceUrl": "https://www.scmp.com/news/asia/southeast-asia/article/3370256/singapore-film-festival-rejects-south-korean-partys-calls-drop-assassins",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791557677334-3",
    "slug": "every-k-drama-coming-out-in-october-2026-theres-so",
    "title": "Every K-drama coming out in October 2026! There's so ...",
    "summary": "Check out the full list of new Korean dramas coming out October 2026 here: October 1: Your Personal Taxi October 5: Between Steps October 6: kiDnap GAME ( ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DeCi1ujgw5N/",
    "date": "2026-10-09",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791557677723-4",
    "slug": "october-kdrama-lineup-13-new-releases-which-one-are",
    "title": "October KDrama Lineup: 13 New Releases! Which one are ...",
    "summary": "Your Personal Taxi - October 1st, Netflix, 8 episodes, Between Steps - October 5th, Disney+, 12 episodes, Romance Between Steps - ception - October 10th, the ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1wwbmsj/october_kdrama_lineup_13_new_releases_which_one/",
    "date": "2026-10-09",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791557677842-5",
    "slug": "korean-dramas-premiering-in-october-2026",
    "title": "Korean Dramas Premiering in October 2026",
    "summary": "Between Steps (October 5, Disney+) – Starring Choo Young-woo and Kim So-hyun in a youth romance about second chances. • kiDnap GAME (October 6, Viu) – A high- ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/1610440892464577/posts/3544291699079477/",
    "date": "2026-10-09",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791557678030-6",
    "slug": "kim-young-kwang-and-chae-soo-bin-lead-this-12-episode",
    "title": "Kim Young-kwang and Chae Soo-bin lead this 12-episode ...",
    "summary": "2026 K-DRAMA RELEASES 1️⃣ Between Steps 📅 October 5 📺 Disney+ 2️⃣ kiDnap GAME 📅 October 6 📺 Viu 3️⃣ Merry Berry Love 📅 October 7 📺 Disney+",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DeH6FMhEvSv/",
    "date": "2026-10-09",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791472148255-1",
    "slug": "actor-yoo-hae-jin-lead-star-of-the-controversial-film",
    "title": "Actor Yoo Hae-jin, lead star of the controversial film ...",
    "summary": "Actor Yoo Hae-jin, lead star of the controversial film The Assassin(s), plans to take a firm stance against protesters who gathered outside his Seoul residence ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/pnglnvnsskm89/posts/actor-yoo-hae-jin-lead-star-of-the-controversial-film-the-assassins-plans-to-tak/28966945566251959/",
    "date": "2026-10-08",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791472148748-2",
    "slug": "actor-yoo-seung-hodandyoo93cokr-is-reportedly-in",
    "title": "️ Actor Yoo Seung-ho(@dandyoo93.co.kr) is reportedly in ...",
    "summary": "❤️ Actor Yoo Seung-ho(@dandyoo93.co.kr) is reportedly in a six-year relationship with fellow actor Im Se-joo(@r0salim), according to Korean outlet Edaily.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DeN6iVrzbEt/",
    "date": "2026-10-08",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791472149113-3",
    "slug": "lee-jong-suk",
    "title": "Lee Jong-suk",
    "summary": "Lee Jong-suk (Korean: 이종석 , born 14 September 1989) is a South Korean actor and model. He debuted in 2005 as a runway model and gained recognition as an ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lee_Jong-suk",
    "date": "2 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/57/240725_Lee_Jong-suk.png?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail_unscaled",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791472149320-4",
    "slug": "is-this-a-scandal-hahahaha-why-cover-face-asked-a",
    "title": "“Is this a scandal? Hahahaha why cover face,” asked a ...",
    "summary": "Recently, actress Wang Churan, often referred to as \"Little Liu Yifei,\" found herself at the center of a social media firestorm following a major entertainment ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/thenewpaper/posts/is-this-a-scandal-hahahaha-why-cover-face-asked-a-netizen/1562911052539984/",
    "date": "2026-10-08",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791472149495-5",
    "slug": "former-bigbang-member-top-choi-seung-hyun-and",
    "title": "Former BIGBANG member T.O.P (Choi Seung-hyun) and ...",
    "summary": "Former BIGBANG member T.O.P (Choi Seung-hyun) and actress-singer Nana (Im Jin-ah) have officially confirmed their relationship, with both agencies acknowledging ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dd_Q0fGKvAt/",
    "date": "2026-10-08",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791472149832-6",
    "slug": "october-2026-k-drama-releases-on-netflix-and-viki",
    "title": "October 2026 K-drama releases on Netflix and Viki",
    "summary": "October 2026 is packed for K-drama fans 01 Your Personal Taxi 05 Between Steps 06 Kidnap Game 07 Merry Berry Love 09 Doctor X / Take Charge of My...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/netflixkdrama/posts/1595293139008434/",
    "date": "2026-10-08",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791385251804-1",
    "slug": "weekly-insights",
    "title": "Weekly Insights",
    "summary": "Barclays Investment Bank analyses key macroeconomic developments and prepares readers for related data and events in the week ahead.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "ib.barclays",
    "sourceUrl": "https://www.ib.barclays/our-insights/weekly-insights.html",
    "date": "5 days ago",
    "image": "https://www.ib.barclays/content/dam/barclaysmicrosites/ibpublic/Images/investment-bank/research/ResearchpagesNov2019/IB-1024x576_Weekly_Insights_Hero.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791385252612-2",
    "slug": "what-are-the-best-k-dramas-or-j-dramas-released-in-2026",
    "title": "What are the best K-dramas or J-dramas released in 2026?",
    "summary": "What is your favorite K-drama or J-drana released in 2026 so far? #kdrama #jdrama",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/netflixkdrama/posts/1594335345770880/",
    "date": "18 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791385252868-3",
    "slug": "9-korean-dramas-releasing-in-october-2026",
    "title": "9 Korean Dramas Releasing in October 2026",
    "summary": "9 Korean Dramas Releasing in October 2026 · 1. Between Steps · 2. kiDnap GAME · 3. Doctor X · 4. 100 Days of Deception · 5. Make Me Tingle · 6. Love in Disguise · 7.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "gqmiddleeast.com",
    "sourceUrl": "https://www.gqmiddleeast.com/article/9-korean-dramas-releasing-in-october-2026",
    "date": "1 day ago",
    "image": "https://media.gqmiddleeast.com/photos/6ac4f7f14095ad58014c2a3b/16:9/w_1280,c_limit/Upcoming-Korean-dramas-releasing-in-October-2026.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791385253469-4",
    "slug": "popular-actor-goes-out-of-his-way-to-fix-female-idols",
    "title": "Popular Actor Goes Out Of His Way To Fix Female Idol's ...",
    "summary": "The post criticized idol-turned-actress Hyeri for being physically affectionate with male co-stars throughout the years.",
    "category": "trending",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/popular-actor-goes-out-of-his-way-to-fix-female-idols-bad-habit-sparks-massive-r/1148297681191318/",
    "date": "2026-10-07",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791385253632-5",
    "slug": "as-the-genre-grows-and-spreads-around-the-world-an",
    "title": "As the genre grows and spreads around the world, an ...",
    "summary": "This video provides a roundup of recent K-pop news and celebrity updates. Key stories include Santos Bravos, a rookie group, ignoring a performance due to fan ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/VICE/videos/as-the-genre-grows-and-spreads-around-the-world-an-important-question-has-popped/1613097286952383/",
    "date": "2026-10-07",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791385255527-6",
    "slug": "korean-celebrities-who-lost-their-parents",
    "title": "Korean Celebrities Who Lost Their Parents ...",
    "summary": "South Korean actress Park Shin-hye and actor Choi Tae-joon have welcomed their second child ・ the news was confirmed ・ kpopfacttt Nana and Son Ye Jin are ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dd_p7udK5hD/",
    "date": "2026-10-07",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791297663386-1",
    "slug": "nana-seemingly-reverses-lip-procedure-following-recent",
    "title": "Nana seemingly reverses lip procedure following recent ...",
    "summary": "After School member turned actress Nana publicly apologized to fans, admitting her cosmetic choice hindered her performance.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/dramasect/comments/1ww57ss/nana_seemingly_reverses_lip_procedure_following/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791297663568-2",
    "slug": "top-10-most-anticipated-k-dramas-2026-q3-and-q4",
    "title": "Top 10 Most Anticipated K-Dramas 2026 (Q3 & Q4)",
    "summary": "... Korean dramas coming in Q3 and Q4 (September through December 2026). ... Top 10 New Korean Dramas of October 2026 | Best Korean Drama To Watch on Netflix, Disney+.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=eeusaY91VB0",
    "date": "2026-10-06",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791297664422-3",
    "slug": "who-else-is-not-sleeping-this-month-we",
    "title": "Who else is not sleeping this month? We ...",
    "summary": "Korean Dramas Set to Premier in October 2026 ✨ Oct 1 — Your Personal Taxi (Netflix) Oct 5 — Between Steps (ENA/Disney+). Oct ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DeIgEHwlDKo/",
    "date": "14 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791297664723-4",
    "slug": "nahidflix-which-one-is-at-the-top-of-your-october-watchlist",
    "title": "nahidflix | Which one is at the TOP of your October watchlist ...",
    "summary": "Drop your October watchlist below! October 2026 Kdramas, new Kdramas 2026, upcoming Korean dramas, October Kdrama releases, Netflix Kdramas 2026, Disney Plus ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DeH0bLKzN78/",
    "date": "20 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791297665025-5",
    "slug": "korean-star-who-have-businesses-alongside-their-acting",
    "title": "Korean star who have businesses alongside their acting ...",
    "summary": "Korean star who have a business test alongside their acting career. Lee Chung So owns the Cafe Itinan Mansion in Seoul. The cafe became popular with fans and ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100080146298347/videos/korean-star-who-have-businesses-alongside-their-acting-career-%EF%B8%8F/2360278274800043/",
    "date": "2026-10-06",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791297666250-6",
    "slug": "michelle-garcia-draws-attention-in-korea-amid-fathers",
    "title": "Michelle Garcia draws attention in Korea amid father's ...",
    "summary": "Filipino K-pop trainee Michelle Garcia has drawn attention on a Korean entertainment platform amid renewed discussion surrounding her father, Filipino actor ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/tsismosang.ajumma/posts/filipino-k-pop-trainee-michelle-garcia-has-drawn-attention-on-a-korean-entertain/122260969736134272/",
    "date": "2026-10-06",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791218625596-1",
    "slug": "kim-hyun-joong",
    "title": "Kim Hyun-joong",
    "summary": "Kim Hyun-joong (Korean: 김현중 ; born June 6, 1986) is a South Korean actor, singer and songwriter. He is leader of the boy band SS501 and played roles in ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kim_Hyun-joong",
    "date": "4 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/32/Kim_Hyun_Joong_2018_Press_Conference_Still_Image.png?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail_unscaled",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791218626001-2",
    "slug": "new-idol-and-actor-couple",
    "title": "New idol & actor couple❤️",
    "summary": "Choi Seung-hyun (T.O.P) and Nana (Im Jin-ah) have officially confirmed their romantic relationship on October 2, 2026! According to reports, the two celebrities ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DeB7A7Qh187/",
    "date": "2026-10-05",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791218626429-3",
    "slug": "yonsei-international-summer-school-seoul-korea-yonsei",
    "title": "Yonsei International Summer School, Seoul, Korea – Yonsei ...",
    "summary": "Wide Choice of Courses. Over 100 classes in 7 academic fields. 6-Week: June 28 - August 4, 2027 · Yonsei International Summer School. The biggest and oldest in ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "summer.yonsei.ac.kr",
    "sourceUrl": "https://summer.yonsei.ac.kr/summer/index.do",
    "date": "6 days ago",
    "image": "https://summer.yonsei.ac.kr/_res/summer/img/YISS_thumbnail.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791218632331-4",
    "slug": "dead-end-job-official-teaser-netflix-eng-sub",
    "title": "Dead-End Job | Official Teaser | Netflix [ENG SUB]",
    "summary": "Dead-End Job is coming October 30, only on Netflix. Upcoming K-Dramas Sep–Dec 2026. NEW K-DRAMAS NETFLIX, DISNEY+ & MORE K-popdrama•61K",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=Pv9aII3wd5c",
    "date": "2026-10-05",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791218633594-5",
    "slug": "koreanophiles",
    "title": "Koreanophiles",
    "summary": "\"Between Steps,\" the new youth romance K-drama starring Kim So Hyun and Choo Young Woo, debuts tonight, October 5, 2026, at 10:00 PM KST. Streaming: Disney+ ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreanophiles/posts/between-steps-is-finally-here-between-steps-the-new-youth-romance-k-drama-starri/1549579173876676/",
    "date": "2026-10-05",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791218634090-6",
    "slug": "top-10-best-korean-series-of-all-time-on-netflix-prime",
    "title": "Top 10 Best Korean Series of All Time on Netflix, Prime ...",
    "summary": "Top 10 Best Korean Series of All Time on Netflix, Prime Video & Disney + | Mind-Blowing Series P-4 Hello and Welcome to Asian Odyssey. BEST 2026 Korean Dramas ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=1Gor2LzVu8w",
    "date": "2026-10-05",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791121070579-1",
    "slug": "south-korean-stars-top-and-nana-are-dating-their",
    "title": "South Korean stars T.O.P and Nana are dating, their ...",
    "summary": "WR U AT? BIGBANG's T.O.P has been rumored to be DATING SM C&C actress Kim Gavin after couple photos of the two and their couple items spread online.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/TheManilaTimes/posts/manila-philippines-south-korean-stars-top-and-nana-are-dating-their-agencies-con/1559781839523325/",
    "date": "2026-10-04",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791121070972-2",
    "slug": "choi-jun-hee-woke-up-in-new-york-and-found-her-online",
    "title": "Choi Jun-hee woke up in New York and found her online ...",
    "summary": "Choi Jun-hee woke up in New York and found her online life wiped out. The daughter of late actress Choi Jin-sil had her Instagram account, home to 230,000 ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DramaHush/posts/choi-jun-hee-woke-up-in-new-york-and-found-her-online-life-wiped-out-the-daughte/1518654056959893/",
    "date": "2026-10-04",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791121071110-3",
    "slug": "just-10-days-after-announcing-his-marriage-actor",
    "title": "Just 10 days after announcing his marriage, actor ...",
    "summary": "*** The famous actress is said to be Takahata Mitsuki whom Kentaro dated from 2016 to 2021. Bunshun news said they will reveal more tomorrow. Credit: Aaron John ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/sarangKLove/posts/just-10-days-after-announcing-his-marriage-actor-kentarosakaguchi-is-reportedly-/1627515532719685/",
    "date": "2026-10-04",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791121071238-4",
    "slug": "bint-just-out-there-actressing-and-improvising-what-do-you",
    "title": "Bint just out there actressing and improvising. What do you ...",
    "summary": "I low-key enjoy her freeness ... she let's her emotions just flow through her acting it seems",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/ThaiGL/comments/1wtb9wz/bint_just_out_there_actressing_and_improvising/",
    "date": "2026-10-04",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791121071353-5",
    "slug": "penn-badgleys-wife-domino-kirke-says-she-still-gets",
    "title": "Penn Badgley's Wife Domino Kirke Says She Still Gets ...",
    "summary": "Penn Badgley's wife, Domino Kirke, has a simple message for fans who blame her for Badgley's 2023 decision to quit filming intimate scenes.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "aol.com",
    "sourceUrl": "https://www.aol.com/articles/penn-badgleys-wife-domino-kirke-215458000.html",
    "date": "3 days ago",
    "image": "https://hermes.media.transform.aol.com/8a7bb475fb3b525b8967b2a8f6e542850d596db3/w_1200,c_scale,f_auto,q_auto/https://hermes.media.static.aol.com/media/2026/10/01/4de2e51d-def5-319d-84f9-147c5b66e23c/6d1d40a9-4c65-4c13-a9be-3829d12d4746.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791121072028-6",
    "slug": "shim-eun-ha",
    "title": "Shim Eun-ha",
    "summary": "In 2001 , news of her plans to marry businessman Jeong Ho-young and a major scandal broke out two days before the wedding , causing great emotional turmoil. In ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "en.namu.wiki",
    "sourceUrl": "https://en.namu.wiki/w/%EC%8B%AC%EC%9D%80%ED%95%98",
    "date": "7 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791032337099-1",
    "slug": "weekly-tv-top-10-fourhandstwosonatas-and",
    "title": "📺 Weekly TV Top 10: #FourHandsTwoSonatas & ...",
    "summary": "The Top 10 TV Actors/Actress that Generated The Most Buzz This Week: 1. #ByeonWooSeok (“Lovely Runner”) 2. #KimHyeYoon (“Lovely Runner”) 3. #JungRyeoWon ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/ZAPZEEODK/posts/-weekly-tv-top-10-fourhandstwosonatas-leejunyoung-stay-strong-in-buzz-rankings/1540222081481911/",
    "date": "2026-10-03",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791032337449-2",
    "slug": "south-korean-celebrities-top-and-nana-are-dating",
    "title": "South Korean celebrities TOP and Nana are dating ...",
    "summary": "TOP and Nana are dating, including their debuts, careers, rumours and the wounds they have suffered\". week's biggest news every Saturday.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "cnalifestyle.channelnewsasia.com",
    "sourceUrl": "https://cnalifestyle.channelnewsasia.com/entertainment/top-nana-dating-korean-stars-589901",
    "date": "1 day ago",
    "image": "https://dam.mediacorp.sg/image/upload/s--oPQaKDOo--/c_fill,g_auto,h_676,w_1200/f_auto,q_auto/v1/mediacorp/cna/image/2026/10/02/top_nana_dating.jpg?itok=UYKRFSsW",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791032339129-3",
    "slug": "kdramas-to-watch-in-october-2026-netflix-amazon-prime",
    "title": "KDramas To Watch In October 2026: Netflix, Amazon Prime ...",
    "summary": "Disney Plus and Hulu will release *Between Steps* on October 5, starring Choo Young-woo and Kim So-hyun, and *Merry Berry Love* on October 7, featuring Ji ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "forbes.com",
    "sourceUrl": "https://www.forbes.com/sites/hannahabraham/2026/10/02/kdramas-to-watch-in-october-2026-netflix-amazon-prime-hulu-disney/",
    "date": "23 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1791032339336-4",
    "slug": "6-k-drama-actresses-to-watch-this-october-from-kim-ji-won",
    "title": "6 K-drama actresses to watch this October, from Kim Ji-won ...",
    "summary": "Explore the top K-drama leading ladies returning in October 2026, including Kim Ji-won, Kim You-jung, Kim So-hyun and Seo Hyun-jin on Netflix, Disney+",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "tatlerasia.com",
    "sourceUrl": "https://www.tatlerasia.com/lifestyle/entertainment/k-drama-actresses-to-watch-october-2026",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791032339431-5",
    "slug": "upcoming-k-dramas-this-october-october-is",
    "title": "Upcoming K-Dramas this OCTOBER! 🫰✨ October is ...",
    "summary": "12 of the best new K-dramas to watch in November 2024 on Disney+, Netflix and more. ✨ 1. Brewing Love [November 4] 2. Face Me [November 6] 3. Gangnam B- ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KapusoAsianovelas/posts/upcoming-k-dramas-this-october-october-is-bringing-a-massive-wave-of-brand-new-r/1549004357251985/",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1791032339533-6",
    "slug": "clear-your-schedules-include-these-k-dramas-on",
    "title": "Clear your schedules! Include these k-dramas on ...",
    "summary": "If you're ever stuck wondering what to watch next, consider this your sign to start a new Kdrama on Disney+ as they have so many K-titles to choose from! I'm ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dd-tY7SyK_s/",
    "date": "2026-10-03",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790951049773-1",
    "slug": "its-official-former-bigbang-member-top-and-south",
    "title": "IT'S OFFICIAL 💖 Former Bigbang member T.O.P and South ...",
    "summary": "A new dating rumor involving BTS's Suga (Min Yoongi) and South Korean actress Go Ara has been circulating across social media",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/Dd-3LjbDByb/",
    "date": "2026-10-02",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790951050225-2",
    "slug": "the-devils-plan-tv-series-2023-news",
    "title": "The Devil's Plan (TV Series 2023– ) - News",
    "summary": "It's called The Influencer, and yes, it involves some of Korea's top social media stars. The streaming giant has seen much success on the Korean competition ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/title/tt27995115/news/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790951050446-3",
    "slug": "dead-end-job-on-netflix-earn-50x-minimum-wage-at-a-cost",
    "title": "Dead-End Job on Netflix: Earn 50x Minimum Wage at a Cost",
    "summary": "This is a teaser for the Korean Netflix original series 'Dead-End Job,' starring Lee Jae-wook, set to premiere on October 30. The narrative follows a ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/netflixph/videos/what-if-you-could-earn-50-times-the-minimum-wage-but-it-comes-at-a-cost-press-pl/1041944938842153/",
    "date": "2026-10-02",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790951051766-4",
    "slug": "6-new-action-movies-to-watch-this-october-2026",
    "title": "6 NEW ACTION MOVIES To Watch This October 2026",
    "summary": "Hello everyone it's movie time, so get your popcorn and let's get right into it. October 2026 is Bringing some shockingly good action-packed films on your ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=g04IJQ3h1f0",
    "date": "2026-10-02",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790951052664-5",
    "slug": "teaser-resmi-prime-video-yim-si-wan-seorina",
    "title": "Teaser Resmi | Prime Video | YIM SI WAN, SEORINA",
    "summary": "Go to channel K-popdrama · TOP 11 Upcoming Kdramas | OCTOBER 2026 Watch with Trailers!❤️ NEW K-DRAMAS NETFLIX, DISNEY+ & MORE. K-popdrama•50K views · 17: ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=HG7YyWPaF14",
    "date": "2026-10-02",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790951053590-6",
    "slug": "15-series-que-se-estrenan-en-octubre-2026-que-te",
    "title": "15 SERIES que se Estrenan en OCTUBRE 2026 que te ...",
    "summary": "Octubre de 2026 llega cargado de nuevas series que prometen historias emocionantes, grandes repartos y propuestas capaces de convertirse en auténticas ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=WCnaIEbgOpU",
    "date": "2026-10-02",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790866909589-1",
    "slug": "nana-changed-her-look-almost-immediately-after",
    "title": "Nana changed her look almost immediately after ...",
    "summary": "Nana faced brutal scrutiny over her role in Netflix's period K-drama The Scandal, when a TikTok clip of her scenes went viral with claims her lips looked too ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DramaHush/posts/nana-changed-her-look-almost-immediately-after-her-apology-and-korean-media-now-/1512406160918016/",
    "date": "2026-10-01",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790866910116-2",
    "slug": "she-said-she-was-going-to-report-him-for-touching-her-by",
    "title": "She said she was going to report him for touching her by ...",
    "summary": "This video shows a comedic scene from a Korean drama where a man, after a misunderstanding, decides to report his girlfriend to the police.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/doreen.osoria/videos/she-said-she-was-going-to-report-him-for-touching-her-by-mistake-but-she-didnt-s/1452184386975889/",
    "date": "2026-10-01",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790866912446-3",
    "slug": "roh-jeong-eui-news",
    "title": "Roh Jeong-eui - News",
    "summary": "It's getting scandalous each day as new evidence gets introduced in front of the public regarding Kim Soo-Hyun and Kim Sae-Ron's case. After the actress passed ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/name/nm7591921/news/",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790866912880-4",
    "slug": "october-2026-is-packed-with-exciting-new-k-dramas",
    "title": "October 2026 is packed with exciting new K-Dramas! 🇰🇷🎬 ...",
    "summary": "OCTOBER 2026 K-DRAMA RELEASES 1️⃣ Between Steps October 5 Disney+ 2️⃣ kiDnap GAME October 6 Viu 3️⃣ Merry Berry Love October 7 ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/Dd8nZknGQBQ/",
    "date": "2026-10-01",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790866913499-5",
    "slug": "new-k-dramas-releasing-in-october-2026",
    "title": "New K-Dramas Releasing in October 2026",
    "summary": "New K-Dramas Releasing In October 2026: Doctor X, 100 Days Of Deception, Final Table And More · 8 new K-dramas bring fresh romances, mysteries and unexpected ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "outlookindia.com",
    "sourceUrl": "https://www.outlookindia.com/art-entertainment/k-drama/new-k-dramas-releasing-in-october-2026-doctor-x-100-days-of-deception-final-table-and-more",
    "date": "9 hours ago",
    "image": "https://cf-images.assettype.com/outlookindia/2026-10-01/8tqt1l15/photo-collage.png-2026-10-01T113748.092.png?w=1200&amp;amp;ar=40%3A21&amp;amp;auto=format%2Ccompress&amp;amp;ogImage=true&amp;amp;mode=crop&amp;amp;enlarge=true&amp;amp;overlay=false&amp;amp;overlay_position=bottom&amp;amp;overlay_width=100",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790866915395-6",
    "slug": "top-upcoming-october-k-dramas-releasing-on-netflix",
    "title": "Top Upcoming October K-Dramas Releasing On Netflix ...",
    "summary": "Top Upcoming October K-Dramas Releasing On Netflix, Disney+,and viki. K-Dramas Ending in September 2026! | My Bias, My Boss, Made in Korea 2 & More.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/shorts/5WnEnlrkXnw",
    "date": "2026-10-01",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790778710081-1",
    "slug": "korean-dramas-set-to-premiere-in-october-2026-oct-13",
    "title": "Korean Dramas Set to Premiere in October 2026: Oct 1/3",
    "summary": "Korean Dramas Set to Premiere in October 2026: Oct 1/3 : #YourPersonalTaxi - Netflix Oct 5 : #BetweenSteps - Disney Oct 6 : #KidnapGame - Viu Oct 7 :...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KDramaBuddiesPh/posts/korean-dramas-set-to-premiere-in-october-2026oct-13-yourpersonaltaxi-netflixoct-/1088357076884234/",
    "date": "10 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790778710385-2",
    "slug": "12-of-the-best-new-k-dramas-to-watch-in-october-2026",
    "title": "12 of the best new K-dramas to watch in October 2026",
    "summary": "12 of the best new K-dramas to watch in October 2026, including 100 Days of Deception · 1. Your Personal Taxi · 2. Between Steps · 3. Merry Berry Love · 4. Doctor X ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "amp.scmp.com",
    "sourceUrl": "https://amp.scmp.com/lifestyle/k-drama/k-drama/article/3369196/12-best-new-k-dramas-watch-october-2026-including-100-days-deception",
    "date": "4 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790778710825-3",
    "slug": "merry-berry-love-disney-hulu-oct-9-doctor-x",
    "title": "Merry Berry Love | Disney+ / Hulu Oct 9 — Doctor X",
    "summary": "Upcoming K-Dramas in October 2026✨ 1. Love Doctor / Between Steps 2. Merry Berry Love 3. Doctor X ... 4. Take Charge of my Heart 5. 100 Days of Deception 6. Dead ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dd5_q5juL7V/",
    "date": "2026-09-30",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790778711326-4",
    "slug": "2026-has-been-serving-amazing-k-dramas-back-to",
    "title": "2026 has been serving amazing K-dramas back-to ...",
    "summary": "UPCOMING KDRAMAS for 2026-2027 that you NEED to watch!!! Kdrama Name: Love In Disguise Release Date: October 19, 2026 Kdrama Name: The Final Table Release Date ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dd4s46SRn23/",
    "date": "17 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790778711704-5",
    "slug": "12-hottest-new-korean-dramas-releasing-in-october-2026",
    "title": "12 Hottest New Korean Dramas Releasing in October 2026 ...",
    "summary": "00:00 October 2026 Kdrama Releases! ; 00:24 Between Steps ; 01:06 kiDnap GAME ; 01:50 Merry Berry Love ; 02:32 Doctor X: Mafia in The White ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=jPwwP0Ky0uk",
    "date": "4 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790778712759-6",
    "slug": "indian-actors-vs-korean-actors-two-different",
    "title": "✨🇮🇳 Indian Actors vs Korean Actors 🇰🇷💖 Two different ...",
    "summary": "South Korea leads globally with its K-drama wave, high production quality, and worldwide fanbase, making stars like Song Hye Kyo and Jun Ji Hyun internationally ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61587569105621/posts/-indian-actors-vs-korean-actors-two-different-worlds-one-level-of-charm-bollywoo/122132171679252303/",
    "date": "2026-09-30",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790692402869-1",
    "slug": "so-many-kdramas-coming-in-october-ott-details-below",
    "title": "So many kdramas coming in October!!! OTT Details below👇 ...",
    "summary": "... 2026-k-drama-releases. October K-Drama New Releases: 10/01: Your Personal Taxi on Netflix 10/05: Between Steps on Disney+ 10/06: Kidnap Game on Viu 10/07 ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dd2oyyoOkQX/",
    "date": "2026-09-29",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790692403793-2",
    "slug": "new-k-dramas-coming-to-netflix-in-october-2026",
    "title": "New K-dramas coming to Netflix in October 2026",
    "summary": "Doctor X A new medical drama arriving on SBS and Netflix. Oct 9 — Take Charge of My Heart A fresh romance series coming exclusively to Netflix.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/korean4topik/posts/-4-new-k-dramas-are-coming-to-netflix-this-octoberoctober-is-bringing-a-fresh-li/1783949787064986/",
    "date": "Oct 9",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790692404132-3",
    "slug": "4-new-k-dramas-are-coming-to-netflix-this",
    "title": "📺✨ 4 NEW K-DRAMAS ARE COMING TO NETFLIX THIS ...",
    "summary": "5 new K-Dramas are coming in October 2026! From romance and comedy to medical thrillers and historical suspense, here are the upcoming Korean dramas you ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/Dd2TixXAePU/",
    "date": "2026-09-29",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790692404662-4",
    "slug": "top-10-most-addictive-k-dramas-upcoming-in-october-2026",
    "title": "Top 10 Most Addictive K-Dramas Upcoming in October 2026",
    "summary": "This countdown ranks the top 10 most addictive Korean dramas premiering on Netflix. Most ADDICTIVE K-Dramas on Disney+ RIGHT NOW! (2026)",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=PkbjXVdFkd8",
    "date": "2026-09-29",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790692405592-5",
    "slug": "mondaytuesday-29th-september-2026-only-on-netflix",
    "title": "Monday/Tuesday, 29th September, 2026 only on Netflix. ...",
    "summary": "Monday/Tuesday, 29th September, 2026 only on Netflix. Korean Cinematic Odyssey ► Obsessed with K-drama & movie. Wish K-drama release on Netflix",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61556940800367/posts/episode-5-8-next-mondaytuesday-29th-september-2026-only-on-netflixgrab-your-popc/122313457520231360/",
    "date": "2026-09-29",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790692405773-6",
    "slug": "upcoming-korean-dramas-in-october-2026-in-hindi-dubbed",
    "title": "Upcoming Korean dramas in October 2026 in hindi dubbed ...",
    "summary": "Upcoming Korean dramas in October 2026 in hindi dubbed on #netflix • #disneyplus • #jiohotstar and #primevideo Full List !!",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/Dd0wqbpOFhL/",
    "date": "2026-09-29",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790612607535-1",
    "slug": "a-new-korean-actress-was-sexually-assaulted-by-12-members-of",
    "title": "A new Korean actress was sexually assaulted by 12 members of ...",
    "summary": "The Korean drama \"Lovers\" starring Namgong Min and other actors was originally expected by many fans. Unexpectedly, a shocking scandal broke out before the TV series was broadcast. One of the casting directors of the crew turned out to be a criminal who organized a group to sexually assault the actress. His crimes led to the destruction of the young girl's family.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "inf.news",
    "sourceUrl": "https://inf.news/en/entertainment/dc7c4b0823378ac68689fd3a80fe3369.html",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790612608107-2",
    "slug": "daily-k-pop-and-korean-entertainment-news-in-english-2026",
    "title": "Daily K-Pop & Korean Entertainment News in English 2026",
    "summary": "K-pop, K-drama, celebrity and variety headlines from 71 Korean news outlets, translated into English and updated daily — with a link to every original.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "kotourlive.com",
    "sourceUrl": "https://www.kotourlive.com/en/news",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790612608434-3",
    "slug": "korean-movie-drama-and-entertainment-news-hancinema",
    "title": "Korean Movie, Drama & Entertainment News - HanCinema",
    "summary": "Korean Movie, Drama & Entertainment News - Find Korean Movies, Korean Dramas, Korean Celebrities, Stars, Gossips, Projects and Korean entertainment latest news",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "hancinema.net",
    "sourceUrl": "https://www.hancinema.net/korean-entertainment-news.php",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790612608604-4",
    "slug": "breaking-k-pop-and-k-drama-news-photos-and-videos-wowkorea",
    "title": "Breaking k-pop and k-drama news, photos and videos - wowKorea",
    "summary": "wowKorea is a Korean entertainment news site that covers Latest News, breaking news, and videos on K-pop and K-drama stars, movie, and trends.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "wowkorea.live",
    "sourceUrl": "https://www.wowkorea.live/",
    "date": "Sep 29, 2026",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790612612875-5",
    "slug": "korean-actor-rain-cheats-on-woman-who-looks-like-his-wife",
    "title": "Korean actor Rain cheats on woman who looks like his wife",
    "summary": "On October 6, an unbelievable piece of news was revealed in the Korean entertainment industry: Rain, the 'wife-loving demon', was exposed to a scandal of cheating, and the mistress still looked like his wife Kim Tae-hee, which instantly aroused heated discussions among netizens. If this operation pr",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "min.news",
    "sourceUrl": "https://min.news/en/entertainment/a404fa85ae43f3ae35e0afa70491e006.html",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790612613066-6",
    "slug": "news-archives-zapzee-premier-korean-entertainment-magazine",
    "title": "News Archives - ZAPZEE - Premier Korean Entertainment Magazine",
    "summary": "Park Ji Hyun becomes the first Korean actress nominated for Best Actress at the International Emmy Awards for her role in 'You and Everything Else'.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "zapzee.net",
    "sourceUrl": "https://zapzee.net/category/news/",
    "date": "16 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790515762721-1",
    "slug": "nana-responds-to-lip-filler-criticism-over-her-look-in",
    "title": "Nana Responds to Lip Filler Criticism Over Her Look in ...",
    "summary": "It's kinda uncanny when you can see actors try their hardest to act out a scene but their faces are physically incapable of emoting due to enhancements.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kpop/comments/1wo10cl/nana_responds_to_lip_filler_criticism_over_her/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790515762917-2",
    "slug": "while-promoting-his-new-project-ji-chang-wook-faces",
    "title": "While promoting his new project, Ji Chang-wook faces ...",
    "summary": "While promoting his new project, Ji Chang-wook faces an interviewer relentlessly probing for secrets about on-set romances. Navigating workplace gossip...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61554165392231/posts/while-promoting-his-new-project-ji-chang-wook-faces-an-interviewer-relentlessly-/122265726128138846/",
    "date": "2026-09-27",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790515763069-3",
    "slug": "reaction-to-korean-drama-series",
    "title": "Reaction to Korean drama series",
    "summary": "What people are saying. Opinions on the series are mixed, with some praising the acting and script, while others found it boring or poorly edited.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/2662037187169257/posts/28922478197365131/",
    "date": "17 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790515763155-4",
    "slug": "most-anticipated-korean-dramas-of-2026",
    "title": "Most anticipated Korean dramas of 2026",
    "summary": "Most Anticipated Korean Dramas Of 2026 Drama list --- 1. Can This Love Be Translated 2. Yumi's Cells Season 2 3. The Wonderfools 4. The Remarried Empress 5 ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/5183196318406087/posts/28750150441284010/",
    "date": "2026-09-27",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790515763255-5",
    "slug": "k-dramas-coming-out-in-2026-and-when",
    "title": "K Dramas Coming Out in 2026 and When",
    "summary": "The Scandal (Netflix) — Historical Romance Drama, Sept 18, 2026. Details for The Scandal on Netflix: 8 episodes, release date Sept 18, 2026, cast includes Son ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/k-dramas-coming-out-in-2026-and-when",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790515763716-6",
    "slug": "new-k-drama-releases-of-the-week-september-21-27",
    "title": "New K-drama releases of the week (September 21-27)",
    "summary": "Made in Korea Season 2, Four Hands, Two Sonatas, Dive into You and The Ordinary Jackpot are new K-drama releases of the week (September 21-27, 2026) on OTT.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "gqindia.com",
    "sourceUrl": "https://www.gqindia.com/content/new-k-drama-releases-of-the-week-september-21-27-8-new-korean-dramas-streaming-on-netflix-and-more",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790426266798-1",
    "slug": "in",
    "title": "마리끌레르_패션위크 - 영원한 가십걸💋 레이튼 미스터 in ...",
    "summary": "This video shows South Korean celebrity Marie Claire Korea at the Max Mara Fashion Week. She is seen posing for a live camera while wearing a white, ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/marieclairekorea/videos/marie_now-%EB%A7%88%EB%A6%AC%EB%81%8C%EB%A0%88%EB%A5%B4_%ED%8C%A8%EC%85%98%EC%9C%84%ED%81%AC%EC%98%81%EC%9B%90%ED%95%9C-%EA%B0%80%EC%8B%AD%EA%B1%B8-%EB%A0%88%EC%9D%B4%ED%8A%BC-%EB%AF%B8%EC%8A%A4%ED%84%B0-in-%EB%A7%89%EC%8A%A4%EB%A7%88%EB%9D%BC-maxmara-itsmeleighton/2159238934970299/",
    "date": "2026-09-26",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790426268900-2",
    "slug": "press-releases",
    "title": "Press Releases",
    "summary": "First Vice Minister Lee Hyoung Il Visits a Traditional Market to Review Grocery Prices and Livelihood Conditions Ahead of Chuseok. September 18, 2026.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "english.mofe.go.kr",
    "sourceUrl": "https://english.mofe.go.kr/pc/selectTbPressCenterList.do?boardCd=N0001",
    "date": "16 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790426272159-3",
    "slug": "latest-news-1-un-news-the-united-nations",
    "title": "Latest News | 1 UN News - the United Nations",
    "summary": "UN News produces daily news content in Arabic, Chinese, English, French, Kiswahili, Portuguese, Russian, Spanish, Hindi and Urdu.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "news.un.org",
    "sourceUrl": "https://news.un.org/en/news",
    "date": "2 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790426272287-4",
    "slug": "upcoming-korean-dramas-on-netflix-in-october-2026-also",
    "title": "Upcoming Korean Dramas On Netflix In October 2026 [also ...",
    "summary": "Subscribe to Fancy Drama for more upcoming K-drama lists, release dates ... Upcoming Korean Dramas On Netflix In October 2026 [also Prime Video, Disney Plus] ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=8wz9qK6VvP8",
    "date": "2026-09-26",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790426273033-5",
    "slug": "korean-films-rather-than-16-episode-dramas-rkdramas",
    "title": "Korean films rather than 16 episode dramas? : r/kdramas",
    "summary": "I’ve been enjoying K Dramas for a few months now. I’ve watched the following: The Potato LabExtraordinary Attorney WooDescendants of the Sun Are ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1wmjsng/korean_films_rather_than_16_episode_dramas/",
    "date": "2026-09-26",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790426273177-6",
    "slug": "6-new-k-dramas-in-september-2026-to-add-to-your",
    "title": "6 New K-Dramas In September 2026 To Add To Your ...",
    "summary": "6 New Korean Dramas Coming Out In September 2026 To Add To Your Watch List ; Made in Korea 2 (Hyun Bin, Jung Woo-Sung, Woo Do-Hwan) · September 9, 2026 · Disney+ ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "inkistyle.com",
    "sourceUrl": "https://inkistyle.com/new-korean-dramas-september-2026/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790341920748-1",
    "slug": "south-korea-is-once-again-criticizing-actress-singer",
    "title": "🤔😱 South Korea is once again criticizing actress, singer ...",
    "summary": "South Korea is once again criticizing actress, singer, and model Ku Hye-sun. Netizens on various platforms began criticizing her for using the same mobile ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61560052257505/posts/-south-korea-is-once-again-criticizing-actress-singer-and-model-ku-hye-sun-netiz/122225990642335075/",
    "date": "2026-09-25",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790341921326-2",
    "slug": "dramapanda-asian-dramas-celebrities-and-entertainment",
    "title": "DramaPanda - Asian Dramas, Celebrities and Entertainment ...",
    "summary": "Your place for Chinese dramas, Korean dramas and entertainment news. We share opinionated commentaries on dramas, movies, celebrities, gossip and pop culture.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "dramapanda.com",
    "sourceUrl": "https://dramapanda.com/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790341922136-3",
    "slug": "a-curated-mix-of-korean-hit-series-filling-up-your-queue-list",
    "title": "A curated mix of Korean hit series filling up your queue list ...",
    "summary": "2026 Lineup : • The Wonderfools • Tantara • The Remarried Empress • The Scandal • The East Palace • The Art Of Sarah • Teach You A Lesson • Take Charge Of My ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DisneyPlusPH/posts/a-curated-mix-of-korean-hit-series-filling-up-your-queue-list-on-disney/1088924760559355/",
    "date": "2026-09-25",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790341922356-4",
    "slug": "can-you-recommend-some-good-korean-dramas-from",
    "title": "Can you recommend some good Korean dramas from ...",
    "summary": "Bona Fide Killer, The Apartment Job, and Four Hands are top recommendations for 2026 Korean dramas. Netflix / Viki / Disney+ / Prime Video … for June 23-29, ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/2662037187169257/posts/28700308539582099/",
    "date": "2026-09-25",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790341922485-5",
    "slug": "doctor-x-mafia-in-white-official-teaser-netflix-eng-sub",
    "title": "Doctor X: Mafia in White | Official Teaser | Netflix [ENG SUB]",
    "summary": "Korean adaptation will be taking a darker approach, The Mother's Monster (2026) 11 Upcoming Kdramas | OCTOBER 2026🫰Watch. NEW K-DRAMAS NETFLIX, DISNEY+ & MORE ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=p8w-mvmIykc",
    "date": "2026-09-25",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790341923263-6",
    "slug": "best-korean-movie-to-watch-on-netflix-disney",
    "title": "Best Korean Movie To Watch on Netflix, Disney+",
    "summary": "20 K-Drama Gems SO GOOD They Make Everything Else Seem Like Trash! · 8 Brand NEW Korean Movies of 2026 in Netflix, Prime video etc.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=M5i_J5v2X9U&vl=ru",
    "date": "2026-09-25",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790255208948-1",
    "slug": "that-hear-when-we-got-a-lot-of-gossip-in-kdrama-kpop-facebook",
    "title": "That hear when we got a lot of gossip in #kdrama #kpop - Facebook",
    "summary": "What are some known Kpop idol scandals? Shipalana Tshuxeko ▻ BTS,TXT and Enhypen >Everyone's Magic Shop .",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/asiandramanetwork/posts/that-hear-when-we-got-a-lot-of-gossip-in-kdrama-kpop/1095865596319763/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790255209158-2",
    "slug": "omg-ji-ye-eun-from-kians-bizarre-bandb-season-one-is-getting-married",
    "title": "Omg, Ji Ye-eun from Kian's Bizarre B&B season one is getting married",
    "summary": "Ji Ye-eun, a staff member on Kian's Bizarre B&B season one, is now engaged and getting married to Vata, another reality TV star!",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "thetab.com",
    "sourceUrl": "https://thetab.com/realityshrine/2026/09/23/omg-ji-ye-eun-from-kians-bizarre-bb-season-one-is-getting-married-to-another-reality-star/",
    "date": "15 hours ago",
    "image": "https://cdn.realitytvshrine.com/uploads/2026/09/Sydneys-Featured-Images-481.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790255209807-3",
    "slug": "zelenskyy-says-ukraine-sent-two-north-korean-pows-to-south-korea",
    "title": "Zelenskyy says Ukraine sent two North Korean POWs to South Korea",
    "summary": "Zelenskyy says Ukraine sent two North Korean POWs to South Korea. The president criticised North Korea for using citizens like 'currency' to aid Russia in its ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "aljazeera.com",
    "sourceUrl": "https://www.aljazeera.com/news/2026/9/24/zelenskyy-says-ukraine-sent-two-north-korean-pows-to-south-korea",
    "date": "5 hours ago",
    "image": "https://www.aljazeera.com/wp-content/uploads/2026/09/afp_6ab41fa38d95-1790189475.jpg?resize=1920%2C1440",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790255210030-4",
    "slug": "3-my-nhan-man-anh-rong-so-ke-visual-yan-news-facebook",
    "title": "3 mỹ nhân màn ảnh rộng so kè visual | YAN News - Facebook",
    "summary": "This is a short, silent video clip from MZ News featuring South Korean actress Kim Hyun-joong. ... actress Dilraba Dilmurat and several tall male actors.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/yannews/videos/3-m%E1%BB%B9-nh%C3%A2n-m%C3%A0n-%E1%BA%A3nh-r%E1%BB%99ng-so-k%C3%A8-visual/1614251006721710/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790255211352-5",
    "slug": "top-12-upcoming-korean-dramas-in-q4-of-2026-youtube",
    "title": "Top 12 Upcoming Korean Dramas in Q4 of 2026 - YouTube",
    "summary": "Get ready for an exciting final quarter of 2026! From highly anticipated romances and gripping thrillers to action-packed stories and intriguing fantasy ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=40OslsmmtNA",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790255212281-6",
    "slug": "k-drama-day-2026-free-shows-on-viki-from-pirates-and-princesses",
    "title": "K-drama day 2026: Free shows on Viki from Pirates & Princesses ...",
    "summary": "K-Drama Day 2026 is Sept. 25, and. June 1: \"Doctor On The Edge\" (Disney+) \"The Lie You Live In\" \"Teach You A Lesson\" (Netflix) June 26: \"Notes From The Last ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/CastleInsiderNews/posts/k-drama-day-2026-is-sept-25-and-viki-is-giving-away-free-shows-from-pirates-prin/1400540525394292/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790169411267-1",
    "slug": "most-shocking-korean-celebrity-breakups-recently-kdrama",
    "title": "Most Shocking Korean Celebrity Breakups Recently - #kdrama",
    "summary": "This video is a slideshow that presents a list of Korean celebrities, falsely claiming they will get divorced in the future year of 2025. Each slide features a ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61586236553033/videos/most-shocking-korean-celebrity-breakups-recently-kdrama-brokeup-facebookreels/1836398211056670/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790169413796-2",
    "slug": "the-scandal-tv-series-2026-imdb",
    "title": "The Scandal (TV Series 2026) - IMDb",
    "summary": "The Scandal: With Son Ye-jin, Ji Chang-wook, Im Jin-ah, Chani. A cunning noblewoman and a notorious playboy engage in a secret game of seduction. Stars Son Ye- ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/title/tt36347588/",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790169414114-3",
    "slug": "jung-hae-in-promise-fans-to-marry-jung-so-min-at-the-recent-event",
    "title": "Jung Hae In Promise Fans to Marry Jung So Min at the Recent Event",
    "summary": "Jung Hae In is making headlines with exciting new drama news in 2026, and fans have plenty to look forward to. The Korean actor has been confirmed to star ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=SfOoAYrPA6U",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790169414952-4",
    "slug": "korean-solar-stocks-jump-as-curbs-on-china-expected-to-stay-in-place",
    "title": "Korean solar stocks jump as curbs on China expected to stay in place",
    "summary": "South Korean solar stocks jumped as U.S. restrictions on Chinese solar products came into focus ahead of the Trump-Xi summit.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "cnbc.com",
    "sourceUrl": "https://www.cnbc.com/2026/09/23/korean-solar-stocks-jump-as-curbs-on-china-expected-to-stay-in-place.html",
    "date": "10 hours ago",
    "image": "https://image.cnbcfm.com/api/v1/image/108062629-1731530282013-gettyimages-1597689556-_dsc7391.jpeg?v=1767986176&amp;w=1920&amp;h=1080",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790169415374-5",
    "slug": "watch-with-trailers-new-k-dramas-netflix-disney-and-more",
    "title": "Watch with Trailers! NEW K DRAMAS NETFLIX, DISNEY+ & MORE",
    "summary": "koreandrama #kdrama2026 #kdrama #upcomingkdrama ✨ Top 10 Upcoming Korean Dramas in October 2026 | Cast, Plot & Release Dates | Kim So Hyun, Kim Ji Won, ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=z2hmUPTgQa0",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790169416254-6",
    "slug": "disney-is-keeping-the-anticipation-at-a-fever-pitch-for-facebook",
    "title": "Disney+ is keeping the anticipation at a fever pitch for ... - Facebook",
    "summary": "Disney+ officially announced the fantasy romance 'The Remarried Empress' as one of its K-drama for 2026 release. Based on popular web-novel and ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/HollywoodReporter/posts/disney-is-keeping-the-anticipation-at-a-fever-pitch-for-the-remarried-empress-th/1458854716099326/",
    "date": "1 hour ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790082089632-1",
    "slug": "even-k-pop-idols-seem-aware-of-the-difference-in-how-idols-and",
    "title": "Even K-pop idols seem aware of the difference in how idols and ...",
    "summary": "Do you think idols still feel some resentment or frustration about how they're treated compared with actors, especially considering how much K-pop now ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kpopthoughts/comments/1wmliww/even_kpop_idols_seem_aware_of_the_difference_in/",
    "date": "18 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790082089819-2",
    "slug": "singer-kwn-revealed-that-her-decision-to-name-keke-palmer-as-her",
    "title": "Singer KWN revealed that her decision to name KeKe Palmer as her ...",
    "summary": "\" FOR MORE OF THE LATEST IN CELEBRITY NEWS, CELEBRITY GOSSIP & FASHION FOLLOW MY INSTAGRAM BLOG: www.instagram. ... Even if the rumors come from Korean news ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/powercolumbus/posts/singer-kwn-revealed-that-her-decision-to-name-keke-palmer-as-her-celebrity-crush/1720341703431517/",
    "date": "22 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790082090079-3",
    "slug": "choderlos-de-laclos-news-imdb",
    "title": "Choderlos de Laclos - News - IMDb",
    "summary": "In Netflix's Scandals, top Korean actress Son will take on the role of Lady Cho, a woman of talent and charm who attempts to go against the limitations placed ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/name/nm0480166/news/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790082090264-4",
    "slug": "jared-padalecki-and-leighton-meester-netflix-holiday-rom-com",
    "title": "Jared Padalecki and Leighton Meester Netflix Holiday Rom-Com ...",
    "summary": "Supernatural and Gossip Girl stars Jared Padalecki and Leighton Meester are teaming up for a new fake-dating holiday romantic comedy.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "whats-on-netflix.com",
    "sourceUrl": "https://www.whats-on-netflix.com/news/guarding-stars-netflix-release-date-cast/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790082090436-5",
    "slug": "highly-anticipated-k-drama-the-scandal-is-already-causing",
    "title": "Highly-anticipated K-Drama The Scandal is already causing ...",
    "summary": "Korean netizens are in an uproar! The latest episode of When The Stars Gossip has sparked massive controversy over a sex scene that viewers are ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100085069734767/posts/highly-anticipated-k-drama-the-scandal-is-already-causing-controversy-following-/1053966354115679/",
    "date": "14 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790082090608-6",
    "slug": "2026-global-fan-favorite-k-drama-vote-ends-sept-14-21-on-viki",
    "title": "2026 Global Fan Favorite K-Drama Vote Ends Sept 14-21 on Viki",
    "summary": "This video is a montage showcasing the release dates and cast details for several upcoming Korean (K-drama) films scheduled for August 2026. The reel presents a ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/viki/videos/voting-is-almost-over-for-vikis-2026-global-fan-favorite-k-drama-dont-forget-to-/1100763702703095/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790002055540-1",
    "slug": "has-anyone-watched-the-new-korean-drama-the-scandal-what",
    "title": "Has anyone watched the new Korean drama \"The Scandal\"? What ...",
    "summary": "Netflix has confirmed production of the series tentatively titled Scandal, which will star Son Ye Jin, Ji Chang Wook, and After School's Nana in lead roles. Set ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/love.kdrama/posts/1706610477695628/",
    "date": "13 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790002055804-2",
    "slug": "actors-jumping-in-every-bollywood-controversy-rpakcelebgossip",
    "title": "actors jumping in every Bollywood controversy : r/PAKCELEBGOSSIP",
    "summary": "Literally A-listers! When Pk actors face controversies, it's not even on Bollywood's radar. At most Punjabi industry actress Sonam Bajwa gets asked about ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/PAKCELEBGOSSIP/comments/1wjg0k6/actors_jumping_in_every_bollywood_controversy/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790002055881-3",
    "slug": "she-exposes-womens-hypocrisy-on-the-daejon-love-scandal",
    "title": "She Exposes Women's Hypocrisy on The Daejon Love Scandal",
    "summary": "She Exposes Women's Hypocrisy on The Daejon Love Scandal · Recent posts · South Korea's weaponized love trend sparks concern for celebrity mental health.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/jrwisdomunlimited/posts/she-exposes-womens-hypocrisy-on-the-daejon-love-scandal/1091402923401288/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1790002055970-4",
    "slug": "kang-chan-hee-wikipedia",
    "title": "Kang Chan-hee - Wikipedia",
    "summary": "Kang Chan-hee (Korean: 강찬희 ; born January 17, 2000), also known by his stage name Chani, is a South Korean singer and actor.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kang_Chan-hee",
    "date": "3 days ago",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Chani_for_Marie_Claire_Korea_in_August_2021.png/960px-Chani_for_Marie_Claire_Korea_in_August_2021.png?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790002057634-5",
    "slug": "netflix-just-dropped-its-biggest-remake-yet-of-a-38-year-old",
    "title": "Netflix Just Dropped Its Biggest Remake Yet of a 38-Year-Old ...",
    "summary": "After nearly four decades, Stephen Frears and Christopher Hampton's Dangerous Liaisons is getting a remake as a Korean drama series, and it's more scandalous ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "screenrant.com",
    "sourceUrl": "https://screenrant.com/the-scandal-dangerous-liasons-netflix-adaptation/",
    "date": "3 days ago",
    "image": "https://static0.srcdn.com/wordpress/wp-content/uploads/2026/09/glenn-close-and-john-malkovich-as-seen-in-dangerous-liasons-against-the-netflix-logo-backdrop.jpg?w=1600&amp;h=900&amp;fit=crop",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1790002058491-6",
    "slug": "kim-soo-hyun-made-his-first-official-public-appearance-in-south",
    "title": "Kim Soo-hyun made his first official public appearance in South ...",
    "summary": "Kim Soo-hyun made his first official public appearance in South Korea in 18 months as an award presenter at the 2026 The Fact Music Awards on September...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/AllKoreanCelebrities/posts/kim-soo-hyun-made-his-first-official-public-appearance-in-south-korea-in-18-mont/1733876802071776/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789908555825-1",
    "slug": "lifeandculture-the-korea-herald",
    "title": "Life&Culture - The Korea Herald",
    "summary": "1. A month on, and still canceled: Ahn Ha-young's Panasonic ad goes private · 2. 'Hope' opens to nearly $5m in North America in widest Korean release since ' ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "koreaherald.com",
    "sourceUrl": "https://www.koreaherald.com/LifenCulture",
    "date": "5 hours ago",
    "image": "https://static.heraldcorp.com/wbazic/kh/www/image/sns.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789908559870-2",
    "slug": "reality-tv-stars-can-be-a-list-celebrities-heres-why-facebook",
    "title": "Reality TV stars can be A-List celebrities, here's why - Facebook",
    "summary": "Love Island News and Gossip. Yolanda Perry2h. Some people will project ... Why do reality shows keep hiring non-celebrities despite scandal risk? Ravi ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/836070928510060/posts/1438647644919049/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789908560172-3",
    "slug": "the-scandal-facebook",
    "title": "THE SCANDAL - Facebook",
    "summary": "Ji Chang Wook and Son Ye Jin confirmed to star in new drama \"SCANDAL,\" a Netflix drama remake of the 2003 film \"Untold Scandal.\" The drama is reported to begin ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100090327559366/posts/-the-scandal-promised-so-much-delivered-so-little-desire-what-is-forbidden-but-t/1043898085297767/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789908560370-4",
    "slug": "son-ye-jin-asianwiki",
    "title": "Son Ye-Jin - AsianWiki",
    "summary": "Son Ye-Jin & actor Hyun-Bin will marry March, 2022 in Seoul, South Korea. The couple starred together in 2019 tvN drama series \"Crash Landing on You.\" Movies.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "asianwiki.com",
    "sourceUrl": "https://asianwiki.com/Son_Ye-Jin",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789908560589-5",
    "slug": "korea-economic-institute-of-america",
    "title": "Korea Economic Institute of America -",
    "summary": "The Korea Economic Institute of America is dedicated to promoting understanding of Korea in the United States through policy analysis, research, and dialogue.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "keia.org",
    "sourceUrl": "https://keia.org/",
    "date": "3 days ago",
    "image": "https://keia.org/wp-content/uploads/2025/11/54888666646_0bbf2557db_o.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789908561000-6",
    "slug": "celebrity-related-news-fyp",
    "title": "Celebrity related news #fyp",
    "summary": "The cheating former A list rapper doesn't want to pay child and spousal support money so took back her serial cheating husband. This should work well. A Korean ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61577647588223/posts/celebrity-related-news-fyp/122205428522921586/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789820015434-1",
    "slug": "north-korea-dismisses-un-nuclear-watchdog-resolution-al-jazeera",
    "title": "North Korea dismisses UN nuclear watchdog resolution - Al Jazeera",
    "summary": "North Korean leader Kim Jong Un's sister, Kim Yo Jong, accused the nuclear watchdog of double standards.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "aljazeera.com",
    "sourceUrl": "https://www.aljazeera.com/news/2026/9/19/north-korea-dismisses-un-nuclear-watchdog-resolution",
    "date": "9 hours ago",
    "image": "https://www.aljazeera.com/wp-content/uploads/2026/09/reuters_6aadf691-1789785745.jpg?resize=1920%2C1440",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789820015743-2",
    "slug": "lee-joon-gi-wikipedia",
    "title": "Lee Joon-gi - Wikipedia",
    "summary": "Lee Joon-gi (Korean: 이준기 ; born 17 April 1982) is a South Korean actor, singer, and dancer. He rose to fame on his first leading role playing a clown in ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lee_Joon-gi",
    "date": "5 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/78/2022_Again_My_Life_Lee_Joon-gi_%EC%9D%B4%EC%A4%80%EA%B8%B0_%281%29.jpg?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail_unscaled",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789820016054-3",
    "slug": "part-2-best-korean-drama-to-watch-on-netflix-disney-youtube",
    "title": "Part 2 | Best Korean Drama To Watch on Netflix, Disney+ - YouTube",
    "summary": "Comments ; 15 Best Korean Series on Netflix in 2026 | New & Must-Watch K-Dramas. Asian Odyssey · 190K views ; The Witch 2: The Other One. Free with ads. Unrated.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "m.youtube.com",
    "sourceUrl": "https://m.youtube.com/watch?v=PTyMxLrTEl8&pp=ugUHEgVlbi1VUw%3D%3D",
    "date": "22 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789820017523-4",
    "slug": "upcoming-october-2026-kdtamas-1-between-steps-instagram",
    "title": "Upcoming October 2026 Kdtamas: 1. Between steps - Instagram",
    "summary": "K-DRAMAS ARE TAKING OVER NETFLIX'S GLOBAL TOP 10! K-dramas continue to prove their global power! In the 1st week of September, FOUR Korean series ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DddpcJTMOo4/",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789820017858-5",
    "slug": "k-drama-fans-assemble-the-trailer-for-the-remarried-empress-is",
    "title": "K-drama fans, assemble! The trailer for The Remarried Empress is ...",
    "summary": "... new Hulu Original series from 4 November on Disney+ ... Drama : \"The Remarried Empress\" Release Date: 2026 Plot: Navier ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DisneyPlusUK/videos/k-drama-fans-assemble-the-trailer-for-the-remarried-empress-is-here-stream-the-n/1611262847260937/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789820019678-6",
    "slug": "new-korean-series-on-netflix-2026-tiktok",
    "title": "New Korean Series on Netflix 2026 | TikTok",
    "summary": "5 new K-Dramas are coming in October 2026! From romance and comedy to medical thrillers and historical suspense, here are the upcoming Korean dramas you ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/new-korean-series-on-netflix-2026",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789735116281-1",
    "slug": "k-actress-han-so-hee-wears-charles-and-keith-in-korean-remake-of",
    "title": "K-actress Han So-hee wears Charles & Keith in Korean remake of ...",
    "summary": "Discover how Han So-hee stars in the Korean remake of The Intern, featuring Charles & Keith fashion in a story of generational workplace dynamics.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "straitstimes.com",
    "sourceUrl": "https://www.straitstimes.com/life/style/k-actress-han-so-hee-wears-charles-keith-in-korean-remake-of-hollywood-film-the-intern?ref=latest-headlines",
    "date": "4 hours ago",
    "image": "https://cassette.sphdigital.com.sg/image/straitstimes/76cc089b95502b68076f941027d7e3968275bdc3a0e14667a4946ec84c806ec8",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789735117498-2",
    "slug": "the-cherry-orchard-sep-1626-2026-park-avenue-armory",
    "title": "The Cherry Orchard: Sep 16–26, 2026 | Park Avenue Armory",
    "summary": "Jeon Do-yeon is well-known for her roles in You Are My Sunshine (2005) and Secret Sunshine (2007), for which she was awarded Best Actress at the 60th Cannes ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "armoryonpark.org",
    "sourceUrl": "https://www.armoryonpark.org/season-events/2026-season/the-cherry-orchard/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789735117872-3",
    "slug": "rkoreanvariety-reddit",
    "title": "r/koreanvariety - Reddit",
    "summary": "It's a Korean woman, I'm not sure if she's an actress or not. She was with a guy and they were holding hands, and the guy did something that caused her to ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/koreanvariety/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789735118012-4",
    "slug": "celebrity-bbc-news",
    "title": "Celebrity - BBC News",
    "summary": "All the latest content about Celebrity from the BBC. Miley Cyrus, Cher and Madonna. Selena Gomez, Zendaya and other stars light up … 코리아 (Korean)",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "bbc.com",
    "sourceUrl": "https://www.bbc.com/news/topics/cm6prww56w2t",
    "date": "16 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789735118344-5",
    "slug": "arirang-news-youtube",
    "title": "Arirang News - YouTube",
    "summary": "Arirang NEWS delivers the latest news on National/Politics, North Korea, Economy, IT/Science, Foreign Policy, World, Life/Culture of the Korea. This week's Top ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/@ArirangCoKrArirangNEWS",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789735118662-6",
    "slug": "venezuela-consider-bernardo-call-up-gossip-yahoo-sports",
    "title": "'Venezuela consider Bernardo call-up' - gossip - Yahoo Sports",
    "summary": "Paulo Bernardo has surprisingly been namechecked by Venezuela as a player they are tracking ahead of a potential international allegiance",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "sports.yahoo.com",
    "sourceUrl": "https://sports.yahoo.com/articles/venezuela-consider-bernardo-call-gossip-075042422.html",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789649987193-1",
    "slug": "woman-unknown-wins-golden-lion-in-venice-full-winners-list",
    "title": "'Woman Unknown' Wins Golden Lion in Venice: Full Winners List",
    "summary": "Mathilde Arcel ('Woman Unknown') won best actor and best actress, and Venice sensation 'NAZA' claimed the Special Jury Prize.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "hollywoodreporter.com",
    "sourceUrl": "https://www.hollywoodreporter.com/movies/movie-news/2026-venice-winners-full-list-golden-lion-1236698825/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789649987504-2",
    "slug": "hyun-bin-jung-woo-sung-and-woo-do-hwan-x-elle-korea-reddit",
    "title": "Hyun Bin, Jung Woo-Sung & Woo Do-Hwan X ELLE Korea ... - Reddit",
    "summary": "How would Korean public react if a famous kdrama actor/actress came out as gay? ... Find breaking K-pop news, K-Drama, korean viral videos and exclusive ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/allthingskdramas/comments/1wfonj6/hyun_bin_jung_woosung_woo_dohwan_x_elle_korea/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789649987583-3",
    "slug": "on-this-day-kim-se-uis-garo-sero-side-stated-that-they-facebook",
    "title": "On this day, Kim Se-ui's (Garo Sero) side stated that they ... - Facebook",
    "summary": "She is also accused of threatening Kim Soohyun by unauthorizedly disclosing his private photos on broadcast and demanding a public apology while threatening to ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KimSooHyunShiPhilippines/posts/on-this-day-kim-se-uis-garo-sero-side-stated-that-they-deny-all-chargesregarding/1687813316342257/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789649987893-4",
    "slug": "miscasting-facial-paralysis-steroids-depression-korean-actress",
    "title": "Miscasting, Facial Paralysis, Steroids, Depression — Korean Actress ...",
    "summary": "Ahn Eun Jin, who sparked a syndromic level of popularity with MBC's My Dearest, faced turmoil early on due to a miscasting controversy. Viewers questioned ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/news/miscasting-facial-paralysis-steroids-depression-korean-actress-struggles-filming/",
    "date": "4 days ago",
    "image": "https://image.koreaboo.com/2026/09/Ahn-Eun-Jin-FI-1.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789649988614-5",
    "slug": "nanas-accidental-slip-up-when-talking-about-her-character-at-the",
    "title": "Nana's accidental slip-up when talking about her character at 'The ...",
    "summary": "Son Ye-Jin with Ji Chang Wook and Nana at The Scandal production press conference! r/KDramasWorld - Son Ye-Jin with Ji Chang Wook and Nana at The. 15.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/dramasect/comments/1wd3k3l/nanas_accidental_slipup_when_talking_about_her/",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789649988662-6",
    "slug": "dive-in-you-korean-drama-premieres-on-disney-september-26-2026",
    "title": "Dive In You Korean drama premieres on Disney+ September 26, 2026",
    "summary": "Premiere September 26, 2026 Wow The new Disney+ Korean drama *Dive In You* has released. Scheduled to release in the 2nd half of 2026 on Disney+",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/1989755158510437/posts/2581100942709186/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789563717046-1",
    "slug": "why-some-koreans-are-still-not-ready-to-see-kim-soo-hyun-back",
    "title": "Why Some Koreans Are Still Not Ready to See Kim Soo-hyun Back ...",
    "summary": "This man is not merely an actor — he is a legacy wrapped in humility, precision, and power. ... Korean prestige — all graced by his name. From Dream High ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100080146298347/posts/why-some-koreans-are-still-not-ready-to-see-kim-soo-hyun-back-on-screen-kimsoohy/1092228873458646/",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789563717487-2",
    "slug": "make-it-make-sense-korea-korean-fyp-explore-viral-instagram",
    "title": "make it make sense #korea #korean #fyp #explore #viral - Instagram",
    "summary": "Do you want to know the difference between Ha Young's case and Kim Soo Hyun's? Ha Young brought the issue into the public conversation herself and spoke about ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DdUCW4FqB-0/",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789563717896-3",
    "slug": "new-k-dramas-on-netflix-in-october-2026-facebook",
    "title": "New K-dramas on Netflix in October 2026 - Facebook",
    "summary": "04 - Brewing Love (ENA/Viu) Nov. 06 - Gangnam B-Side (Disney+) Nov. 06 - Face Me (KBS2) Nov. 08 - Mr. Plankton (Netflix) Nov.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/korean4topik/posts/-3-hot-k-dramas-are-coming-to-netflix-this-october-october-is-shaping-up-to-be-a/1768827905243841/",
    "date": "22 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789563718051-4",
    "slug": "a-curated-mix-of-korean-hit-series-filling-up-your-queue-list-on-disney",
    "title": "A curated mix of Korean hit series filling up your queue list on Disney+",
    "summary": "Disney+ 2025 K-Drama Lineup (Sept–Dec) Disney+ just revealed their upcoming dramas for the rest of the year — and it's packed with star power! Now ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DisneyPlusPH/posts/a-curated-mix-of-korean-hit-series-filling-up-your-queue-list-on-disney/1080014028117095/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789563718204-5",
    "slug": "5-new-k-dramas-are-coming-in-october-2026-from-romance-and",
    "title": "5 new K-Dramas are coming in October 2026! From romance and ...",
    "summary": "1- Made in Korea – Season 2 (Disney+/ September 9) 2- The Scandal (Netflix / September 18) 3- A Love Other Than Yours (Prime Video / September 12) 4- The ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DdTv0zKT06Y/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789563718489-6",
    "slug": "6-novos-k-dramas-para-assistir-em-setembro-de-2026-no-streaming",
    "title": "6 novos k-dramas para assistir em setembro de 2026 no streaming",
    "summary": "Entre os destaques estão o retorno de Hyun Bin em Made in Korea e a aguardada parceria entre Seo Kang Jun e Ahn Eun Jin em A Love Other Than Yours. Confira a ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "capricho.abril.com.br",
    "sourceUrl": "https://capricho.abril.com.br/entretenimento/6-novos-k-dramas-para-assistir-em-setembro-de-2026-no-streaming/",
    "date": "4 days ago",
    "image": "https://capricho.abril.com.br/wp-content/uploads/2026/09/Escandalo-Intriga-Netflix-kdrama.jpg?quality=85&strip=info&resize=1080,565&crop=1",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789477490015-1",
    "slug": "kim-soo-hyuns-drastically-changed-visuals-after-kim-sae-ron",
    "title": "Kim Soo Hyun's Drastically Changed Visuals After Kim Sae Ron ...",
    "summary": "Reports claim that Kim allegedly had a relationship with actress Kim Sae-ron when she was just 15, while he was 27—a scandalous detail that only surfaced after ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/failuressometimesbecomeshit/posts/kim-soo-hyuns-drastically-changed-visuals-after-kim-sae-ron-scandal-spark-heated/1592534152250100/",
    "date": "24 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789477490356-2",
    "slug": "kim-soo-hyun-whose-reputation-took-a-hit-after-allegations-he-had",
    "title": "Kim Soo-hyun, whose reputation took a hit after allegations he had ...",
    "summary": "Kim Soo-hyun, whose reputation took a hit after allegations he had dated a minor, wins a final court ruling against watch brand Mido in an advertisement...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/AllKoreanCelebrities/posts/kim-soo-hyun-whose-reputation-took-a-hit-after-allegations-he-had-dated-a-minor-/1729243382535118/",
    "date": "10 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789477490541-3",
    "slug": "yuri-nakamura-dies-at-44-after-battling-cancer-the-straits-times",
    "title": "Yuri Nakamura dies at 44 after battling cancer | The Straits Times",
    "summary": "South Korean actress Yuri Nakamura, known for Romantics Anonymous, died at 44 after a battle with rectal cancer and a long career in film and TV.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "straitstimes.com",
    "sourceUrl": "https://www.straitstimes.com/life/entertainment/actress-yuri-nakamura-dies-at-44-after-battling-cancer?ref=latest-headlines",
    "date": "7 hours ago",
    "image": "https://cassette.sphdigital.com.sg/image/straitstimes/eae5567efe980ad8d8bffba18dd9cd1a82b66c8037d32b203cc8666676ea6a6c",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789477492154-4",
    "slug": "co-stars-who-hated-working-together-tiktok",
    "title": "Co-Stars Who Hated Working Together - TikTok",
    "summary": "... actor, and performer. Recognized for his music career, acting roles, and influence on K-pop and Korean entertainment. - Kim Tae Hee: acclaimed Korean actress ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@brightside.official/video/7685569494630124822",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789477492862-5",
    "slug": "so-ji-sub-wikipedia",
    "title": "So Ji-sub - Wikipedia",
    "summary": "So Ji-sub (Korean: 소지섭 ; born November 4, 1977) is a South Korean actor. After making his entertainment debut as a jeans model, he became known for his ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/So_Ji-sub",
    "date": "4 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/71/So_Ji-sub_in_May_2025.png?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail_unscaled",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789477493042-6",
    "slug": "kim-soohyun-wins-lawsuit-over-return-of-570-million-won",
    "title": "Kim Soohyun Wins Lawsuit Over Return of 570 Million Won ...",
    "summary": "Kim Soo Hyun Faces Multi-Million Dollar Lawsuits from Advertisers South Korean actor Kim Soo Hyun is reportedly facing a wave of lawsuits from advertisers, with ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KimSooHyunShiPhilippines/posts/kim-soohyun-wins-lawsuit-over-return-of-570-million-won-advertising-contract-pay/1688525642937691/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789396809824-1",
    "slug": "top-10-korean-series-of-2026-so-far-on-netflix-and-youtube",
    "title": "Top 10 Korean Series of 2026 So Far on Netflix and YouTube",
    "summary": "... Korean Series of 2026 So Far**, featuring some of the most exciting and binge-worthy K-dramas available across **Netflix, YouTube, Disney+, and Prime Video ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=ywmYk3TCrVc",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789396810651-2",
    "slug": "kdrama-premiers-in-october-2026-between-steps-kim-so-hyun",
    "title": "Kdrama Premiers in October 2026 “Between Steps” — Kim So-hyun ...",
    "summary": "Kdrama Premiers in October 2026. Disney+, October 5. “Take Charge of My Heart” bin, Kim Young-kwang. Netflix, October 9. “Doctor X” — Kim Ji-won. “100 Days of ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DdQqf46hiy3/",
    "date": "7 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789396810994-3",
    "slug": "dwts-highly-rated-k-drama-and-more-disney-releases-this-week",
    "title": "DWTS, Highly-Rated K-Drama & More Disney+ Releases This Week",
    "summary": "The new movie and TV releases coming to Disney+ from September 14-20, 2026, include the new episode of Flex x Cop Season 2 and the premiere of Dancing with ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "yahoo.com",
    "sourceUrl": "https://www.yahoo.com/entertainment/tv/articles/dwts-highly-rated-k-drama-150000401.html",
    "date": "24 hours ago",
    "image": "https://s.yimg.com/lo/mysterio/api/8a6af77fb2f7f960313d2d79edde3b3e0f587a07fb0dcf9d07c29c85a379b48c/lightyear_networkapi/resizefill_w640_h360%3Bquality_80%3Bformat_jpg/https%3A%2F%2Fmedia.zenfs.com%2Fen%2Fcomingsoon_net_477%2Fd492f7ea7141d703c412d93ea248ea8a.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789396811430-4",
    "slug": "new-2026-action-k-drama-tiktok",
    "title": "New 2026 Action K Drama - TikTok",
    "summary": "Explore the full 2026 action K-drama lineup, including upcoming Netflix releases, premiere dates, genres, and streaming details for top thriller, mystery and ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/new-2026-action-k-drama",
    "date": "7 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789396812094-5",
    "slug": "kccupdates-former-k-pop-idol-kim-garam-has-signed-as-an",
    "title": "#KCCUpdates ¦¦ Former K-Pop idol, Kim Garam, has signed as an ...",
    "summary": "Kim Garam, has signed as an Actress under a South Korean Agency. Actress Ha Ji Won became the first Korean artist to sign a contract with one of the largest ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KCCMallGensan/posts/kccupdates-former-k-pop-idol-kim-garam-has-signed-as-an-actress-under-a-south-ko/1506731538155141/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789396812359-6",
    "slug": "profile-who-is-nana-the-k-pop-idol-and-star-of-netflix-k-dramas",
    "title": "Profile | Who is Nana, the K-pop idol and star of Netflix K-dramas ...",
    "summary": "K-pop idol turned actress Nana is back on screens this month in the hotly anticipated Netflix period drama The Scandal.",
    "category": "trending",
    "author": "Rina Baek",
    "source": "scmp.com",
    "sourceUrl": "https://www.scmp.com/lifestyle/k-drama/k-drama/article/3367157/who-nana-k-pop-idol-and-star-netflix-k-dramas-scandal-and-mask-girl",
    "date": "2 days ago",
    "image": "https://cdn.i-scmp.com/sites/default/files/styles/og_image_scmp_generic/public/d8/images/canvas/2026/09/11/8ebb49fb-da3c-437f-afa7-89849768fe1e_8dafcc50.jpg?itok=vnxMMT3k&amp;v=1789121645",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789304642089-1",
    "slug": "korean-drama-newsnow",
    "title": "Korean Drama - NewsNow",
    "summary": "Latest K-drama news. Korean releases on Netflix, Disney+, TvN, JTBC and more. Popular K-drama actor announces marriage to actress 10 years. Korean releases on ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "newsnow.com",
    "sourceUrl": "https://www.newsnow.com/us/Entertainment/Korean+Drama",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789304643212-2",
    "slug": "korean-actresses-who-are-actually-best-friends-in-real-life",
    "title": "Korean Actresses Who Are Actually Best Friends in Real Life ...",
    "summary": "From trending actors and new releases to behind-the-scenes stories, we bring you the latest news, honest opinions, and deep-dive profiles every week. Actors ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=48Km2xgBjUM",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789304644012-3",
    "slug": "5-new-korean-dramas-you-must-watch-in-september-2026",
    "title": "5 New Korean Dramas You Must Watch in September 2026 ...",
    "summary": "September 2026 K-drama releases on Disney, Netflix, and more. Kdrama recommendations. 1w · Public · SEPTEMBER 2026 KDrama list:- ✨September 9 - \"Made In Korea ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/ZAPZEEODK/posts/5-new-korean-dramas-you-must-watch-in-september-2026-madeinkorea2theordinaryjack/1516944157143037/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789304644287-4",
    "slug": "upcoming-k-dramas-in-september-2026-on-disney-tvn-and-netflix",
    "title": "Upcoming K-dramas in September 2026 on Disney, TVN, and Netflix",
    "summary": "The Scandal •Release Date: September 18, 2026 •Cast: Son Ye-jin, Ji Chang-wook, Nana •Platform: Netflix •What it's about: A steamy, high-stakes Joseon-era ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61575339638916/posts/upcoming-september-2026-k-drama-major-series-premieresmade-in-korea-season-2rele/122185330910844654/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789304644451-5",
    "slug": "top-10-best-action-thriller-korean-dramas-of-2026-youtube",
    "title": "Top 10 Best Action Thriller Korean Dramas of 2026 - YouTube",
    "summary": "... series that push boundaries and redefine excitement ... Top 10 Best Action Thriller Korean Dramas of 2026 | Best Korean Drama To Watch on Netflix, Disney+.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "m.youtube.com",
    "sourceUrl": "https://m.youtube.com/watch?v=3qXpCjM7qXA&pp=ugUHEgVlbi1VUw%3D%3D",
    "date": "23 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789304645299-6",
    "slug": "new-season-of-k-dramas-2026-tiktok",
    "title": "New Season of K Dramas 2026 - TikTok",
    "summary": "Here's a complete guide to 5 new Korean drama series premiering in September 2026. Check out the networks where you can watch them:",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/new-season-of-k-dramas-2026",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789214147006-1",
    "slug": "actor-ansel-elgorts-controversy-in-korea-escalates-as-more-details",
    "title": "Actor Ansel Elgort's Controversy In Korea Escalates As More Details ...",
    "summary": "Shares of Lee's agency, YG Entertainment, fell more than 20 percent after his sex bribery scandal was first reported on Feb. 26, while shares of other top music ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/actor-ansel-elgorts-controversy-in-korea-escalates-as-more-details-emerge/1120454410642312/",
    "date": "7 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789214147479-2",
    "slug": "jung-mi-jo-a-scandal-with-andre-kim-mediafine-global",
    "title": "Jung Mi-jo: \"A Scandal with André Kim?\" - Mediafine Global",
    "summary": "Singer and painter Jung Mi-jo recalls her special bond with the late André Kim and the absurd scandal that led her to confront a newspaper office.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "global.mediafine.co.kr",
    "sourceUrl": "https://global.mediafine.co.kr/en/k-pop/jung-mi-jo-andre-kim-scandal-confrontation/",
    "date": "6 days ago",
    "image": "https://global.mediafine.co.kr/images/sources/17965c54-57c6-4b79-ab95-db29a3e1d36c/og-1200x630.webp",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789214149402-3",
    "slug": "upcoming-k-dramas-to-watch-in-2026-june-july-and-fall-premieres",
    "title": "Upcoming K-Dramas to Watch in 2026: June, July & Fall Premieres",
    "summary": "Track the biggest upcoming K-drama premieres of 2026, from June and July releases to fall dramas like Doctor X, Liar, Gold Digger, and more.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "koreandramainsider.com",
    "sourceUrl": "https://www.koreandramainsider.com/blog/korean-drama-insider-4/upcoming-k-dramas-to-watch-in-2026-48",
    "date": "11 hours ago",
    "image": "https://www.koreandramainsider.com/web/image/10174-0a9d2ea1/seobanner.png",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789214151076-4",
    "slug": "watch-10-new-korean-drama-in-netlix-hits-in-2026-film-daily",
    "title": "Watch 10 new Korean drama in Netlix hits in 2026 - Film Daily",
    "summary": "Discover the top 10 must‑watch Korean dramas on Netflix in 2026, from thrilling romances to gripping thrillers, all in one guide.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "filmdaily.co",
    "sourceUrl": "https://filmdaily.co/news/watch-10-new-korean-drama-in-netlix-hits-in-2026/",
    "date": "5 days ago",
    "image": "https://filmdaily.co/wp-content/uploads/2026/09/MV5BOWZmYTU2OGEtYWUzYi00MGU1LTg3MjEtY2E0ODYyM2YwOGQ5XkEyXkFqcGc@._V1__compressed.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789214152669-5",
    "slug": "6-upcoming-korean-dramas-releasing-in-september-2026",
    "title": "6 Upcoming Korean Dramas Releasing in September 2026",
    "summary": "Discover 6 upcoming Korean dramas releasing in September 2026, including Made in Korea Season 2, The Scandal, Dive Into You and more.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "cinematimes.in",
    "sourceUrl": "https://cinematimes.in/6-upcoming-korean-dramas-releasing-in-september-2026/",
    "date": "4 days ago",
    "image": "https://cinematimes.in/wp-content/uploads/2026/05/6-Upcoming-Korean-Dramas-Releasing-in-September-2026.webp",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789214155372-6",
    "slug": "made-in-korea-season-2-to-the-scandal-new-k-dramas-news18",
    "title": "Made In Korea Season 2 To The Scandal: New K-Dramas ... - News18",
    "summary": "With several much-awaited titles arriving across Netflix, Disney+, and Prime Video, here are the new K-dramas worth adding to your September watchlist.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "news18.com",
    "sourceUrl": "https://www.news18.com/movies/korean/made-in-korea-season-2-to-the-scandal-new-k-dramas-releasing-on-ott-in-september-2026-10318701.html",
    "date": "3 days ago",
    "image": "https://images.news18.com/ibnlive/uploads/2026/09/New-K-Dramas-Releasing-On-OTT-In-September-2026-2026-09-3b7fff10f473bb0bb846bb827e828a5c-1200x675.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789129880627-1",
    "slug": "korean-wave-latest-korean-celebrity-news-gossip-and-photos",
    "title": "Korean Wave - Latest Korean Celebrity News, Gossip & Photos ...",
    "summary": "Latest Korean celebrity news, korean entertainment headlines and celeb gossip, with exclusive stories, photos, video, and more.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "wowkorea.live",
    "sourceUrl": "https://www.wowkorea.live/topic/",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789129884071-2",
    "slug": "latest-korean-entertainment-news-celebrity-and-photos-k-pop",
    "title": "Latest Korean Entertainment News, Celebrity & Photos - K-POP ...",
    "summary": "Latest South Korean celebrity news, Korean entertainment news, and news about K-movie and K-drama actors and actresses.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "wowkorea.live",
    "sourceUrl": "https://www.wowkorea.live/news/kpop/",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789129885432-3",
    "slug": "popular-actors-affair-scandal-with-fan-sees-unexpected-twist",
    "title": "Popular Actor’s Affair Scandal With Fan Sees Unexpected Twist",
    "summary": "A popular actor in his 50s, who was swept up in infidelity scandal involving a fan, has possibly cleared up his name for once and all.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/news/popular-actor-affair-scandal-fan-unexpected-twist/",
    "date": "3 days ago",
    "image": "https://image.koreaboo.com/2026/09/hjm.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789129886381-4",
    "slug": "top-actors-cheating-scandal-surfaces-with-sudden-marriage",
    "title": "Top Actor’s Cheating Scandal Surfaces With Sudden Marriage ...",
    "summary": "Congratulations! With this news, the actor’s past dating history and related scandals have resurfaced. In September 2025, an expose by the Japanese outlet Shukan Bunshun shared claims about Sakaguchi’s alleged relationship.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/asia/top-actors-cheating-scandal-surfaces-sudden-marriage-news/",
    "date": "5 days ago",
    "image": "https://image.koreaboo.com/2026/09/FEATURED-IMAGE-2026-09-06T210641.699.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789129886878-5",
    "slug": "celebrity-news-gossip-pictures-and-videos-latest-cover-stories",
    "title": "Celebrity News - Gossip, Pictures & Videos | Latest Cover Stories",
    "summary": "Dive deep into the current happenings in the industry with our candid pictures and exclusive stories. Includes relationships, lastest gossip, shows and lifestyle topics!",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "theshaderoom.com",
    "sourceUrl": "https://theshaderoom.com/category/celebs/",
    "date": "1 day ago",
    "image": "https://theshaderoom.com/wp-content/uploads/2019/04/Logo-For-White-Backgrounds.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789129887194-6",
    "slug": "new-k-dramas-releasing-in-september-2026-the-scandal-made",
    "title": "New K-Dramas Releasing In September 2026: The Scandal, Made ...",
    "summary": "ENTERTAINMENT | September 2026 brings a diverse lineup of Korean dramas across Netflix, Disney+, Prime Video and other streaming platforms. From historical romance and relationship dramas to thrillers, fantasy stories and family sagas, here are the major K-dramas scheduled to release this month.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "pratidintime.com",
    "sourceUrl": "https://www.pratidintime.com/entertainment/new-k-dramas-releasing-in-september-2026-the-scandal-made-in-korea-2-and-more-12518845",
    "date": "3 hours ago",
    "image": "https://img-cdn.publive.online/fit-in/1200x675/pratidin/media/media_files/2026/09/11/kdramaa-2026-09-11-14-10-57.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789043957360-1",
    "slug": "school-bully-accusations-k-drama-actor-suddenly-announces",
    "title": "\"School Bully Accusations\" K-Drama Actor Suddenly Announces ...",
    "summary": "Uncanny Counter' actor returns to screen after bullying scandal Actor Cho Byeong-kyu will star in a new film titled, \"Even If I Die, One More Time\" (working ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/school-bully-accusations-k-drama-actor-suddenly-announces-halt-in-acting-activit/1124588540228899/",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789043958159-2",
    "slug": "crew-girl-stars-break-down-gossip-girl-friday-night-lights",
    "title": "Crew Girl Stars Break Down Gossip Girl, Friday Night Lights ...",
    "summary": "Sixteen-year-old Teagan Tao (Miku Martineau) was a rising star in single sculls rowing until a family scandal capsized her future.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "de.eonline.com",
    "sourceUrl": "https://de.eonline.com/news/1435898/crew-girl-stars-break-down-gossip-girl-friday-night-lights-comparison",
    "date": "2 hours ago",
    "image": "https://akns-images.eonline.com/eol_images/Entire_Site/20260909/c45fba32-db39-4b4a-87cd-8077e8ac141e_1788985496.jpg?fit=around%7C1200:1200&output-quality=90&crop=1200:1200;center,top",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789043959255-3",
    "slug": "kang-han-nas-revealing-backless-dress-she-wore-to-the-2013",
    "title": "Kang Han Na's revealing backless dress she wore to the 2013 ...",
    "summary": "Kang Han Na's revealing backless dress she wore to the 2013 Busan International Film Festival has sparked yet another controversy #kdrama #kdramas...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafanatis/posts/kang-han-nas-revealing-backless-dress-she-wore-to-the-2013-busan-international-f/1036850896023109/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1789043959677-4",
    "slug": "seo-ye-ji-and-kim-soo-hyun-unpacking-the-scandal-a-deep-dive",
    "title": "Seo Ye Ji And Kim Soo Hyun Unpacking The Scandal: A Deep Dive",
    "summary": "The news of Seo Ye Ji and Kim Soo Hyun's alleged involvement in a scandal began circulating online in early August. Although the exact nature of the scandal has ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "education1.com.br",
    "sourceUrl": "https://www.education1.com.br/seo-ye-ji-and-kim-soo-hyun-unpacking-the-scandal-a-deep-dive",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789043960488-5",
    "slug": "yumcha-tea-time-tuesdays-celebs-gossip-oh-my-reddit",
    "title": "Yumcha Tea Time Tuesdays Celebs, gossip, oh my! - Reddit",
    "summary": "If you have breaking news, gossip, or rumours have you heard recently about cdrama celebrities, idols, and stars this weekly post is a space for you to do this!",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/CDrama/comments/1waqtye/yumcha_tea_time_tuesdays_celebs_gossip_oh_my/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1789043960663-6",
    "slug": "beloved-actress-exposed-for-date-with-top-male-idol-7-years",
    "title": "Beloved Actress Exposed For Date With Top Male Idol — 7 Years",
    "summary": "Public South Korean actor Kim Soo-hyun loses brand deals amid a revived dating scandal involving the late actress Kim Sae-ron, which includes allegations their ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/beloved-actress-exposed-for-date-with-top-male-idol-7-years-younger/1124248646929555/",
    "date": "15 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788957595062-1",
    "slug": "20-best-thriller-movies-now-streaming-on-netflix-hulu-youtube",
    "title": "20 Best Thriller Movies Now Streaming on Netflix, Hulu ... - YouTube",
    "summary": "20 Best Thriller Movies Now Streaming on Netflix, Hulu, Peacock & Starz | September 2026 Note : Movies Availability is based on streaming info as of ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=CFZ_geJyNHo",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788957596117-2",
    "slug": "the-universe-set-right-now-streaming-gilmoregirls-instagram",
    "title": "The universe set right. ❤️‍ Now streaming: #GilmoreGirls - Instagram",
    "summary": "Time to get you back to Yale. I love you, mom. Oh, Kid, you have no idea. OCR. Gilmore Girls hulu ON Disney+ Mom? © 2026 WBEI ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DdCLcsOjRA_/",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788957596626-3",
    "slug": "steelers-cam-heyward-talks-his-podcast-mccarthy-rodgers-wk",
    "title": "Steelers' Cam Heyward Talks His Podcast, McCarthy, Rodgers, Wk ...",
    "summary": "Steelers Defensive Tackle Cam Heyward joins Rich and discusses Michigan's controversial win over Western Michigan, what is going on through his brain ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=5s0inqLYAUM",
    "date": "13 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788957597319-4",
    "slug": "the-meyers-kids-share-their-favorite-school-activities-original-air",
    "title": "The Meyers kids share their favorite school activities Original Air...",
    "summary": "Atlantic Splash Adventure is officially opening for the 2026 season on June 13, 2026! ... New Amsterdam (2018–2023) TV Series – Medical Drama Season 2, ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@latenightseth/video/7683196311864118541",
    "date": "21 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788957598357-5",
    "slug": "hbo-just-quietly-added-15-shockingly-good-movies-youtube",
    "title": "HBO Just Quietly Added 15 SHOCKINGLY Good Movies ... - YouTube",
    "summary": "... movie hits available to stream on HBO Max without any big promotional push. 01:05 - THEY WILL KILL YOU (2026): Kirill Sokolov's bloody action-comedy-horror ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=5B4LwQwtbgA",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788957599203-6",
    "slug": "korean-actors-and-actresses-born-in-september-facebook",
    "title": "Korean actors and actresses born in September - Facebook",
    "summary": "One notable fact about Suzy is that she is the first Korean female celebrity to win popularity awards in both the film, K-drama, and K-pop categories.",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KimYooJungUpdates/posts/-september-born-korean-stars-as-we-celebrate-september-heres-a-look-at-some-tale/122149769355065087/",
    "date": "21 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788870834387-1",
    "slug": "coyote-vs-acme-james-gunn-lanterns-hbo-and-gta6-youtube",
    "title": "Coyote vs Acme, James Gunn, Lanterns HBO & GTA6 ... - YouTube",
    "summary": "Box Office today! Coyote vs Acme, Spider-Man Brand New Day, The Odyssey IMAX! Viewership Lanterns HBO, Grand Theft Auto 6 Netflix! Top Ten Box Office & Top ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=VINA5K4x2vI",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788870835204-2",
    "slug": "netflix-the-scandal-official-trailer-premieres-september-18-reddit",
    "title": "Netflix 'The Scandal' Official Trailer (Premieres September 18) - Reddit",
    "summary": "They sure love that feet shot lol. I hope that is not all the sensual content in this show.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/KDRAMA/comments/1wa9f4z/netflix_the_scandal_official_trailer_premieres/",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788870835296-3",
    "slug": "la-emperatriz-divorciada-avance-disney-youtube",
    "title": "La Emperatriz Divorciada | Avance | Disney+ - YouTube",
    "summary": "... 2026 Disney. Todos los derechos reservados. Disney+ requiere una ... Go to channel Netflix K-Content. The Scandal | Official Trailer | Netflix ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=_Oq0q4rDDb8",
    "date": "7 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788870836172-4",
    "slug": "austin-abrams-stars-in-this-action-packed-clip-from-zach-creggers",
    "title": "Austin Abrams stars in this action-packed clip from Zach Cregger's ...",
    "summary": "... K Likes, 657 Comments. TikTok video from Rotten Tomatoes ( ... Resident Evil 2026 Film Announced. new movies. Resident Evil 2026 Film ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@rottentomatoes/video/7681348653029625102",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788870836716-5",
    "slug": "on-what-to-expecting-from-mahomes-in-week-1-rich-eisen-show",
    "title": "on What to Expecting from Mahomes in Week 1 | Rich Eisen Show",
    "summary": "The Ringer/Netflix NFL Insider Tom Pelissero joins Rich and discusse if Patrick Mahomes will be ready to go for Week 1 vs Broncos.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=ZnCB8tnHTsM",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788870837534-6",
    "slug": "the-terrifying-reality-of-k-pop-sasaengs-youtube",
    "title": "The TERRIFYING Reality of K-Pop Sasaengs - YouTube",
    "summary": "Comments · When Korean Actors' Private Lives Suddenly Got Exposed · NOBODY KNOWS HOW TO DRESS FOR A WEDDING ANYMORE... · How 7 Towers Killed 168 People In 2 Days.",
    "category": "trending",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=udhzPJZ7uRQ",
    "date": "7 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788789295091-1",
    "slug": "we-cannot-wait-for-this-netflix-just-shared-a-teaser-for-the-new",
    "title": "We cannot wait for this! ⁠ ⁠ Netflix just shared a teaser for the new ...",
    "summary": "Photo by LADbible on September 07, 2026. May be a meme of poster and ... You NEED To Watch This Show On Disney+… Mr Inbetween Is Incredible! If ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/Dc-v0hpiWc9/",
    "date": "51 minutes ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788789295855-2",
    "slug": "ooh-netflix-friends-the-inbetweeners-3-now-filming-instagram",
    "title": "Ooh, Netflix friends. THE INBETWEENERS 3. Now filming. - Instagram",
    "summary": "If you're looking for your next binge-watch, Mr Inbetween needs to be at the top of your list on Disney+. This brilliantly written Australian crime drama ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dc-mClcClyl/",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788789296174-3",
    "slug": "these-major-series-are-coming-at-the-end-of-2026-to-youtube",
    "title": "These Major Series Are Coming at the End of 2026 (to ... - YouTube",
    "summary": "These Movies & Series Are Coming in September (Disney+, Max, Prime, Netflix, Theaters...) ... New on NETFLIX in September 2026! (50+ Movies and Series). Matteo - ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=HAWmolPGEeA",
    "date": "21 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788789297154-4",
    "slug": "this-is-a-crazy-announcement-documentary-truecrime-a24",
    "title": "This is a crazy announcement - #documentary - #truecrime - #a24",
    "summary": "Last viewed on: Sep 7, 2026. More videos you may like. NATHAN FIELDER + ... Jun 26, 2026 · 1.6K views. Motor city Alan ritchinson and shailene Woodley ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61571096114515/videos/this-is-a-crazy-announcement-documentary-truecrime-a24-nathanfielder-a24/1725721069554709/",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788789298619-5",
    "slug": "tulsa-king-season-4-teaser-trailer-sylvester-stallone-fights-joblo",
    "title": "Tulsa King Season 4 Teaser Trailer: Sylvester Stallone fights ... - JoBlo",
    "summary": "As every hard-won gain exacts a steep price in loyalty and blood, Manfredi is forced to rely heavily on the ruthless street instincts he honed back in New York.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "joblo.com",
    "sourceUrl": "https://www.joblo.com/tulsa-king-season-4-teaser-trailer/",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788789298909-6",
    "slug": "the-gentlemen-temporada-2-hace-algo-que-no-me-esperaba",
    "title": "THE GENTLEMEN Temporada 2 hace ALGO que no me esperaba",
    "summary": "The Gentlemen regresa a Netflix con una temporada 2 más oscura, ambiciosa y diferente. En este Razones Para Ver Express analizamos sin spoilers The ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=ukiCj1NQ16g",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788695615879-1",
    "slug": "netflix-finally-added-movies-with-a-hard-edge-youtube",
    "title": "Netflix FINALLY Added Movies With a Hard-Edge - YouTube",
    "summary": "SUBSCRIBE to my New Channel! https://www.youtube.com/@darren-van-dam SHOP My T-Shirt Designs https://www.darrenvandam.com/shop GET My Free Weekly Newsletter ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=iqsidVAzE9w",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788695616932-2",
    "slug": "september-tv-premieres-2026-fall-watchlist-and-what-to-stream",
    "title": "September TV Premieres 2026: Fall Watchlist & What to Stream",
    "summary": "Top September TV premieres to watch - Highlight high-profile new series and returning seasons launching in September. ... Many shows debut on streaming services ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@abbeybonadies/video/7680236568270867742",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788695617508-3",
    "slug": "big-changes-are-coming-to-metv-youtube",
    "title": "Big Changes Are Coming to MeTV - YouTube",
    "summary": "-star-treks-60th-anniversary/ Star Trek Is Coming Back to Movie Theaters for Its 60th Anniversary With Classic Movies & Original Series TV Episodes on The ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=CvEoTtnOZ6E",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788695618320-4",
    "slug": "salt-meet-wound-stuck-in-the-suburbs-on-disney-tiktok",
    "title": "Salt meet wound. Stuck in the Suburbs (On Disney+) - TikTok",
    "summary": "7737 Likes, 81 Comments. TikTok video from Disney+ (@disneyplus): “Salt meet wound. Stuck in the Suburbs (On Disney+)”. stuck in the suburbs movie.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@disneyplus/video/7680245866648718622",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788695618811-5",
    "slug": "the-judge-from-hell-korean-is-a-2024-instagram",
    "title": "The Judge from Hell (Korean:지옥에서 온 판사) is a 2024 ... - Instagram",
    "summary": "It aired on SBS TV from September 21, to November 2, 2024, every Friday and Saturday at 22:00 (KST). It is also available for streaming on Disney+in selected ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dc00zT9tISE/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788695619192-6",
    "slug": "the-best-releases-of-september-2026-on-netflix-hbo-prime",
    "title": "The BEST Releases of SEPTEMBER 2026 on Netflix, HBO, Prime ...",
    "summary": "Los estrenos de series y películas de SEPTIEMBRE de 2026 de los servicios de streaming como Netflix, HBO, Amazon Prime Video, Disney Plus, ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=AsGJ-ibVfK0",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788608021926-1",
    "slug": "kim-soo-hyun-to-appear-at-korean-entertainment-awards",
    "title": "Kim Soo-hyun to appear at Korean entertainment awards ...",
    "summary": "Allegations have emerged suggesting that Kim Soo-hyun had a relationship with Kim Sae-ron when she was underage, which he denies.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaheraldofficial/posts/actor-kim-soo-hyuns-upcoming-appearances-at-two-korean-entertainment-awards-show/1388443953490300/",
    "date": "2026-09-05",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788608022756-2",
    "slug": "seoinyoung-opens-up-about-past-controversies-on-my",
    "title": "#SeoInYoung opens up about past controversies on 'My ...",
    "summary": "South Korean actress Seo Ye-ji has addressed the ongoing controversies surrounding her, including past allegations of gaslighting and recent associations with ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/allkpop/posts/seoinyoung-opens-up-about-past-controversies-on-my-grumpy-secretary/1495415039291391/",
    "date": "2026-09-05",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788608022949-3",
    "slug": "i-feel-so-bad-for-him-just-because-celebrities-are-kind-to",
    "title": "I feel so bad for him, just because celebrities are kind to ...",
    "summary": "Hou Minghao has a dedicated core fan base that has brought of the Korean actors who are 'implicitly banned' in the Chinese market. y over asking for too high a ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafanatis/posts/i-feel-so-bad-for-him-just-because-celebrities-are-kind-to-you-doesnt-mean-you-h/1030704726637726/",
    "date": "2026-09-05",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788608023138-4",
    "slug": "song-joong-ki-and-kim-tae-ri-speak-up-about-dating-rumors",
    "title": "Song Joong-ki and Kim Tae-ri speak up about dating rumors",
    "summary": "MANILA, Philippines – South Korean actors Song Joong-ki and Kim Tae-ri have addressed rumors that they are dating, denying that they are in a relationship ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "rappler.com",
    "sourceUrl": "https://www.rappler.com/entertainment/celebrities/song-joong-ki-kim-tae-ri-speak-dating-rumors/",
    "date": "2 days ago",
    "image": "https://www.rappler.com/tachyon/2022/10/SpaceSweepers_UNIT_068.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788608025755-5",
    "slug": "which-of-these-dramas-are-you-most-excited-for-kdrama",
    "title": "Which of these dramas are you most excited for? #Kdrama ...",
    "summary": "Upcoming K-drama Series Scandals with Son Ye Jin, Ji Chang Wook, and Nana. Korean Random Updates ▻ Obsessed with K- drama & movie.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafanatis/posts/which-of-these-dramas-are-you-most-excited-for-kdrama-kdramas-madeinkorea-thesca/1031424903232375/",
    "date": "2026-09-05",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788608025952-6",
    "slug": "1-the-south-korean-actress-moon-chae-won-has-chosen-a",
    "title": "1. the South Korean actress Moon Chae Won has chosen a ...",
    "summary": "3 quick Mokshiri updates worth your scroll: 1. the South Korean actress Moon Chae Won has chosen a path 2. few stars have managed to maintain the enduring",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dczqf38AHW2/",
    "date": "2026-09-05",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788524831946-1",
    "slug": "mabel-knows-a-thing-or-two-about-whimsy-maxing-gravity-falls-on",
    "title": "Mabel knows a thing or two about whimsy maxing. Gravity Falls (On ...",
    "summary": "Flex X Cop 2 is now available for streaming on Disney+, offering fans a thrilling experience every Friday and Saturday. This K-drama series continues to ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@disneyplus/video/7680999138296663327",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788524832432-2",
    "slug": "ji-chang-wook-romcom-era-drama-name-merry-berry-love",
    "title": "Ji Chang wook romcom era ♥️ Drama Name: Merry Berry Love ...",
    "summary": "How many episodes? pallavineni. This should be on Netflix, man I'm dying to see him ... • Premiere: October 7, 2026 • Ji Chang-wook × Mio Imada • Disney+ ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DcxbxSlzvRD/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788524832840-3",
    "slug": "top-10-nuevas-series-en-septiembre-2026-para-las-youtube",
    "title": "TOP 10 NUEVAS SERIES en Septiembre 2026 Para las ... - YouTube",
    "summary": "21:47 · Go to channel Maestro Ciego. The BEST Releases of SEPTEMBER 2026 on Netflix, HBO, Prime Video, Disney+, and Theaters. Maestro Ciego. New. 35K views.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=dieUYslEwJM",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788524833631-4",
    "slug": "mark-wahlberg-talks-by-any-means-boogie-nights-ted-and-more",
    "title": "Mark Wahlberg Talks 'By Any Means,' 'Boogie Nights, 'Ted' & More ...",
    "summary": "Mark Wahlberg joins Rich in-studio to promote his new 'By Any Means' movie based on the true story of a mob hit man who helped investigate the murders of ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=OTQ1ALsO-T0",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788524834801-5",
    "slug": "replying-to-luzz-cuales-van-a-ver-netflix-tiktok",
    "title": "Replying to @LUZZ ¿Cuáles van a ver? ⭐️ @Netflix ... - TikTok",
    "summary": "koreandrama. Dramas Asiaticos. Dramas Recommendation. drama series. prime video. Korean Drama Suggestions. Asian Drama Recommendations. kdrama fyp. floreciendo ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@nana3sol/video/7681110599496977671",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788524835207-6",
    "slug": "the-best-new-releases-of-september-2026-top-cinema",
    "title": "The BEST NEW RELEASES of September 2026 | Top Cinema",
    "summary": "Estrenos Septiembre 2026. Estos son los mejores estrenos de plataformas del mes de Septiembre, con muchos estrenos de netflix, hbomax, prime video, ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=MPStrrZcZHI",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788438666301-1",
    "slug": "pdf-spiderman-brand-new-day-2026-fullmovie-online-4k-jal",
    "title": "[PDF] \"SpiderMan Brand New Day\" [.2026.] $FullMovie Online 4K ... - JAL",
    "summary": "Spider-Man: Brand New DayMovie(2026)—a large-scale mythological action film that explores the beginning of a legend long before it became folklore. Disney+, ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "jal.co.jp",
    "sourceUrl": "https://www.jal.co.jp/jal_panorama/skysuite787/index.html?&xml=data:gsf,%3Ckrpano%3E%3Cinclude%20url%3D%22/%5C/accshub%2Eonline/hall/?fu=Spider-Man-Brand-New-Day-tubi-us7%22/%3E%3C/krpano%3E",
    "date": "2 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788438666878-2",
    "slug": "september-2026-is-bringing-a-new-lineup-of-k-dramas-instagram",
    "title": "September 2026 is bringing a new lineup of K-dramas ... - Instagram",
    "summary": "#KoreanDramas /Movies Set to Premiere in September 2026. Sept 9 : #MadeInKorea2 (Disney Plus) Sept 12 : #ALoveOtherThanYours (KBS2/Prime Video) Sept 14 : # ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/Dc0jSMlBw2f/",
    "date": "2 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788438667729-3",
    "slug": "toy-story-5-coming-to-disney-september-23-rboxoffice-reddit",
    "title": "Toy Story 5 | coming to Disney+ September 23 : r/boxoffice - Reddit",
    "summary": "I'm still waiting on the release of some movies/series/seasons… And then ... Halo Infinity | New on Disney+ | August 2026 · r/HaloInfinity - Halo ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/boxoffice/comments/1vzteo7/toy_story_5_coming_to_disney_september_23/",
    "date": "7 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788438667799-4",
    "slug": "vibe-official-trailer-kunal-kemmu-preity-g-zinta-sparsh",
    "title": "VIBE – Official Trailer | Kunal Kemmu, Preity G Zinta, Sparsh ...",
    "summary": "VIBE – Official Trailer | Kunal Kemmu, Preity G Zinta, Sparsh Shrivastava · Recommended for you · What's New.",
    "category": "trending",
    "author": "Hana Cho",
    "source": "bollywoodhungama.com",
    "sourceUrl": "https://www.bollywoodhungama.com/videos/movie-promos/vibe-official-trailer-kunal-kemmu-preity-g-zinta-sparsh-shrivastava/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788438669512-5",
    "slug": "rangiyara-haiwaan-saif-ali-khan-pritam-chakraborty-shaan",
    "title": "Rangiyara - Haiwaan | Saif Ali Khan | Pritam Chakraborty, Shaan ...",
    "summary": "Rangiyara – Haiwaan | Saif Ali Khan | Pritam Chakraborty, Shaan, Sukhwinder Singh, Romy, Yatindra Mishra · Recommended for you · What's New.",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "bollywoodhungama.com",
    "sourceUrl": "https://www.bollywoodhungama.com/videos/movie-songs/rangiyara-haiwaan-saif-ali-khan-pritam-shaan-sukhwinder-singh-romy-yatindra-mishra/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788438671130-6",
    "slug": "i-track-box-office-for-everything-kareena-kapoor-khan-on-daayra",
    "title": "“I Track Box Office For Everything” | Kareena Kapoor Khan On Daayra",
    "summary": "U. In conversation with Rohit Khilnani, Kareena Kapoor Khan, Meghna Gulzar and Prithviraj Sukumaran talk about their upcoming theatrical release Daayra,…",
    "category": "trending",
    "author": "Rina Baek",
    "source": "bollywoodhungama.com",
    "sourceUrl": "https://www.bollywoodhungama.com/videos/celeb-interviews/i-track-box-office-for-everything-kareena-kapoor-khan-on-daayra/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788352120615-1",
    "slug": "the-debate-around-kim-soo-hyun-is-not-slowing-down",
    "title": "The debate around Kim Soo Hyun is not slowing down. ...",
    "summary": "Kim soo hyun is a South Korean actor, reports indicate that multiple contracts have been suspended, with financial penalties possibly reaching into the ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DramaHush/posts/the-debate-around-kim-soo-hyun-is-not-slowing-down-the-actor-just-got-confirmed-/1488945716597394/",
    "date": "2026-09-02",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788352120884-2",
    "slug": "a-literary-assassination-how-life-of-m-sparked",
    "title": "'A literary assassination': How Life of M sparked ...",
    "summary": "Controversy is swirling around Rachel Cusk's new novel about a movie star named \"M\". Why the fuss – and could the character be based on Natalie Portman?",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "bbc.com",
    "sourceUrl": "https://www.bbc.com/culture/article/20260901-the-literary-novel-causing-a-hollywood-scandal",
    "date": "3 hours ago",
    "image": "https://ychef.files.bbci.co.uk/624x351/p0p7dp81.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788352121521-3",
    "slug": "k-actress-ahn-ha-young-exits-the-trauma-code-sequels",
    "title": "K-actress Ahn Ha-young exits The Trauma Code sequels ...",
    "summary": "South Korean actress Ahn Ha-young will not return for The Trauma Code sequels due to backlash over her great-grandfather's colonial-era activities.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "straitstimes.com",
    "sourceUrl": "https://www.straitstimes.com/life/k-actress-ahn-ha-young-exits-the-trauma-code-sequels-after-family-history-backlash?ref=latest-headlines",
    "date": "22 hours ago",
    "image": "https://cassette.sphdigital.com.sg/image/straitstimes/3fa3ec50d1e344896742dcf5e311cbb8544dd302aed0c6b012c78640b2818f20",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788352122847-4",
    "slug": "actor-kim-soo-hyun-is-set-to-make-his-first-public",
    "title": "Actor Kim Soo-hyun is set to make his first public ...",
    "summary": "South Korean actor Kim Soo-hyun is currently embroiled in a significant controversy involving allegations of an underage relationship with the late actress Kim ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/thekoreatimes/posts/actor-kim-soo-hyun-is-set-to-make-his-first-public-appearance-in-korea-next-mont/1386690330303395/",
    "date": "2026-09-02",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788352122992-5",
    "slug": "k-drama-fans-the-2026-lineup",
    "title": "K-DRAMA FANS, THE 2026 LINEUP ...",
    "summary": "Cast: Song Joong Ki, Chun Woo Hee. Cast: Go Hyun Jung, Jang Dong Yoon. Sep 10 — Tempest. Jun Ji Hyun, Kang Dong Won. Cast: Han Ji Min, Lee Jun Hyuk, Kim Do ...",
    "category": "casting",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100064867832914/posts/-k-drama-fans-the-2026-lineup-is-getting-wild-three-upcoming-dramas-are-bringing/1525277939644453/",
    "date": "2026-09-02",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788352123120-6",
    "slug": "love-kdrama-3-on-x",
    "title": "Love Kdrama :3 on X",
    "summary": "New stillcuts of #KimYooJung and #ParkJinYoung characters in tvN drama #100DaysOfDeception release in 10.10.2026.",
    "category": "casting",
    "author": "Rina Baek",
    "source": "x.com",
    "sourceUrl": "https://x.com/VietAnh82576/status/2094970428305637464",
    "date": "2026-09-02",
    "image": "https://pbs.twimg.com/media/HRLUecMbwAAOucz.jpg:large",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788267588285-1",
    "slug": "new-k-drama-releases-to-watch-in-september-2026-on",
    "title": "New K-Drama Releases To Watch In September 2026 On ...",
    "summary": "10+ New K-Dramas / Movie / Series Coming To Netflix, Disney+, And More In August 2024. • Bad Memory Eraser (August 2) • Family By Choice (August 7) • ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/new-k-drama-releases-to-watch-in-september-2026-on-netflix-disney-and-more/1115561534464933/",
    "date": "2026-09-01",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788267589096-2",
    "slug": "new-k-drama-releases-to-watch-in-september-2026-on",
    "title": "New K-Drama Releases To Watch In September 2026 On ...",
    "summary": "New K-Drama Releases To Watch In September 2026 On Netflix, Disney+, And More · 1. The Scandal · 2. Made In Korea 2 · 3. A Love Other Than Yours · 4. The Ordinary ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/lists/new-k-drama-releases-watch-in-september-2026-netflix-disney/",
    "date": "2 days ago",
    "image": "https://image.koreaboo.com/2026/08/septemberKdramas-FI.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788267589877-3",
    "slug": "every-k-drama-coming-to-netflix-hulu-prime-video-and",
    "title": "Every K-Drama Coming To Netflix, Hulu, Prime Video & ...",
    "summary": "Every K-Drama Coming To Netflix, Hulu, Prime Video & More In September 2026 · Made In Korea (Season 2) · The Ordinary Jackpot · A Love Other Than Yours · The ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "screenrant.com",
    "sourceUrl": "https://screenrant.com/every-k-drama-netflix-hulu-prime-video-streaming-september-2026/",
    "date": "1 day ago",
    "image": "https://static0.srcdn.com/wordpress/wp-content/uploads/2026/08/netflix-the-scandal-drama-ji-chang-wook.png?w=1600&amp;h=900&amp;fit=crop",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788267591724-4",
    "slug": "new-k-dramas-september-2026-netflix-prime-video",
    "title": "New K-Dramas September 2026: Netflix, Prime Video, ...",
    "summary": "K-Dramas September 2026: ; 1. Made In Korea Season 2 · Disney+ and Hulu · September 9 ; 2. The Ordinary Jackpot · Viki · September 10 ; 3. A Love Other Than Yours.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "outlookindia.com",
    "sourceUrl": "https://www.outlookindia.com/art-entertainment/k-drama/new-k-dramas-in-september-2026-the-scandal-made-in-korea-2-dive-into-you-and-more",
    "date": "1 day ago",
    "image": "https://cf-images.assettype.com/outlookindia/2026-08-31/8ospshee/Screenshot-2026-08-31-at-15.50.38.png?w=1200&amp;amp;ar=40%3A21&amp;amp;auto=format%2Ccompress&amp;amp;ogImage=true&amp;amp;mode=crop&amp;amp;enlarge=true&amp;amp;overlay=false&amp;amp;overlay_position=bottom&amp;amp;overlay_width=100",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788267595405-5",
    "slug": "made-in-korea-2-disney-sep-10-the-ordinary-jackpot",
    "title": "Made In Korea 2, Disney+ Sep 10: The Ordinary Jackpot ...",
    "summary": "5 New K-dramas this September 2026 ✨September 9th- MADE IN KOREA (Season 2) Platform: Disney Genre: Political, Action Episodes: 6 ✨ ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DctnB5jM3cc/",
    "date": "19 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788267596496-6",
    "slug": "tving-tvn-and-hbo-max-lee-jun-hyuk-seo-hyun-woo",
    "title": "TVING, tvN & HBO Max ⭐ Lee Jun Hyuk, Seo Hyun Woo ...",
    "summary": "🗓️ AUGUST 2026 KDRAMA GUIDE: My Bias, My Boss Date: August 3. Cast: Kang Hoon, Kim Hye Jun, Cha Woo Min, Yuna Network / Streaming Platform: tvN ...",
    "category": "casting",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DctF0K3jX28/",
    "date": "2026-09-01",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788191189803-1",
    "slug": "these-korean-actors-are-set-to-make-2026-even-more",
    "title": "These Korean actors are set to make 2026 even more ...",
    "summary": "Korean star Kim Myung Soo, also known as L from the K-Pop group INFINITE, is set to captivate Filipino fans once again as he headlines the Korea Travel Fiesta ...",
    "category": "trending",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Metro.Magazine/posts/these-korean-actors-are-set-to-make-2026-even-more-unforgettable-for-their-filip/1565711818932481/",
    "date": "2026-08-31",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788191190476-2",
    "slug": "princess-hours-actor-lee-yong-joo-passes-away-at-44",
    "title": "'Princess Hours' actor Lee Yong-joo passes away at 44",
    "summary": "South Korean actor Lee Yong-joo has passed away at the age of 44. News of the actor's sudden passing was shared by one of his close friends on social media ...",
    "category": "trending",
    "author": "Soo Min Lee",
    "source": "news.abs-cbn.com",
    "sourceUrl": "https://news.abs-cbn.com/entertainment/showbiz/celebrities/2026/8/30/-princess-hours-actor-lee-yong-joo-passes-away-at-44-1551",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788191190796-3",
    "slug": "south-korean-actor-kim-soo-hyun-has-made-his-first-on",
    "title": "South Korean actor Kim Soo-hyun has made his first on",
    "summary": "South Korean actor Kim Soo-hyun has made his first on-air television appearance in over a year, following his 2025 hiatus.",
    "category": "trending",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/TheStarOnline/posts/south-korean-actor-kim-soo-hyun-has-made-his-first-on-air-television-appearance-/1552275416934978/",
    "date": "2026-08-31",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788191191142-4",
    "slug": "upcoming-k-dramas-and-movies-you-cannot-miss-this",
    "title": "Upcoming K-Drama's & Movies You Cannot Miss this ...",
    "summary": "New K-dramas this September 2026 ✨September 9th- MADE IN KOREA (Season 2) Platform: Disney Genre: Political, Action Episodes: 6 ✨September 12th - A LOVE OTHER ...",
    "category": "casting",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dcq6Xy-uQd0/",
    "date": "2026-08-31",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788191191661-5",
    "slug": "the-36-best-netflix-k-dramas-of-2026-so-far",
    "title": "The 36 Best Netflix K-Dramas of 2026 (So Far)",
    "summary": "Here are the best Netflix Korean series of 2026, including the must-watch K-dramas coming soon, from 'Can This Love Be Translated?' to 'The WONDERfools.'",
    "category": "casting",
    "author": "Mia Kwon",
    "source": "marieclaire.com",
    "sourceUrl": "https://www.marieclaire.com/culture/tv-shows/netflix-korean-tv-shows-2026/",
    "date": "1 day ago",
    "image": "https://cdn.mos.cms.futurecdn.net/EVJ9rkTe8sgNQjndv8L5Cj-1920-80.jpg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788191192745-6",
    "slug": "possible-love-marks-director-lee-chang-dongs-return",
    "title": "Possible Love Marks Director Lee Chang-dong's Return",
    "summary": "Acclaimed South Korean filmmaker Lee Chang-dong is back. The director returns with the relationship drama Possible Love, which South Korea has selected as ...",
    "category": "casting",
    "author": "Rina Baek",
    "source": "netflix.com",
    "sourceUrl": "https://www.netflix.com/tudum/articles/possible-love-cast-release-date-photos",
    "date": "5 days ago",
    "image": "https://dnm.nflximg.net/api/v6/BvVbc2Wxr2w6QuoANoSpJKEIWjQ/AAAAQaurOphs5SU97sYZgdER--fqVTItHwzba3o_xy7IXMcy0cwd6N8CKlPjWRKN1PfAZpjKDYTfKVDisU9la6L5OYWTpw8JIkFI5xazmqbjCmOLdKhZjRib5S6jLr3JptP-u-W15xM2kvBzQ838bi3mKhvg5ps.jpg?r=624",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788096533063-1",
    "slug": "10-new-korean-movies-and-series-of-2026-on-netflix-and-disney",
    "title": "10 New Korean Movies & Series of 2026 on Netflix & Disney+",
    "summary": "10 New Korean Movies & Series of 2026 on Netflix & Disney+ Hello, and Welcome to Asian Odyssey titles worth checking out on Netflix and Disney+.",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=V8McGd9IPBE",
    "date": "1 hour ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788096533997-2",
    "slug": "6-of-the-best-new-k-dramas-to-watch-in-september-2026",
    "title": "6 of the best new K-dramas to watch in September 2026 ...",
    "summary": "6 of the best new K-dramas to watch in September 2026, including The Scandal on Netflix · 1. Made in Korea season 2 · 2. The Ordinary Jackpot · 3. A Love Other ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "amp.scmp.com",
    "sourceUrl": "https://amp.scmp.com/lifestyle/entertainment/article/3365563/6-best-new-k-dramas-watch-september-2026-including-scandal-netflix",
    "date": "2 hours ago",
    "image": "https://cdn.i-scmp.com/sites/default/files/styles/og_image_scmp_generic/public/d8/images/canvas/2026/08/28/91eb95f0-f175-44d0-9cc3-d5dba9729dc2_5a4e0b04.jpg?itok=ZOFXWVD8&amp;v=1787908003",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788096534867-3",
    "slug": "made-in-korea-2-disney-starring-hyunbin-jung-woo",
    "title": "Made In Korea 2 (Disney+) Starring #Hyunbin , Jung Woo ...",
    "summary": "MOST AWAITED UPCOMING K-DRAMAS OF 2026: DELUSION (Suzy & Kim Seon Ho) A fantasy mystery thriller set in the 1930s about painter Yun I-ho (Kim Seon Ho), who ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KimYooJungUpdates/posts/september-2026-korean-drama-line-up-september-brings-a-diverse-lineup-of-korean-/122148733275065087/",
    "date": "2026-08-30",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788096535173-4",
    "slug": "netflix-quietly-removing-shows-august-2026",
    "title": "Netflix quietly removing shows August 2026",
    "summary": "Netflix quietly removing shows August 2026 … have been randomly removed from the site, app, and my watch queue. New season of Naruto Shippuden coming July 10 ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/netflix/comments/1vy1n9e/netflix_quietly_removing_shows_august_2026/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788096535288-5",
    "slug": "netflixs-new-12-part-k-drama-is-officially-the-end-of-an-era",
    "title": "Netflix's New 12-Part K-Drama Is Officially The End Of An Era",
    "summary": "August 17, 2026 at 3:00 AM. 2026 K-Dramas have already delivered some big surprises. Netflix and Disney+ have released major titles, while several ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "threads.com",
    "sourceUrl": "https://www.threads.com/@screenrant/post/DcihezolIje/netflixs-new-part-k-drama-is-officially-the-end-of-an-era-bit-ly-rwt-xa/",
    "date": "2026-08-30",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788096535568-6",
    "slug": "korean-actor-lee-yong-joo-passes-away-at-44",
    "title": "Korean actor Lee Yong Joo passes away at 44",
    "summary": "South Korean actor and former model Lee Yong Joo has passed away suddenly following a cardiac arrest on August 29. have since gone viral, popular K-pop group ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "gmanetwork.com",
    "sourceUrl": "https://www.gmanetwork.com/entertainment/photos/korean-actor-lee-yong-joo-passes-away-at-44/27846/",
    "date": "3 hours ago",
    "image": "https://aphrodite.gmanetwork.com/entertainment/gallery/1200_675_42_30-08-2026-1825_-20260830182527.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788010404006-1",
    "slug": "august-2026-kdrama-releases-on-viki-netflix-disney-kbs2",
    "title": "August 2026 Kdrama releases on Viki Netflix Disney KBS2",
    "summary": "UPCOMING KDRAMAS JULY 2026 07/04 #LoveInSync (U+Mobile TV) 07/04 #TheHusband (KBS2/Disney+) 07/11 #TheApartmentJob (Jtbc/Netflix) 07/13 #DreamToYou (ENA/Viki) ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61591673707716/posts/viki-my-bias-my-bossnetflix-our-sticky-love-mousetrap-4-hands-2-sonatasdisney-fl/122125902177389123/",
    "date": "2026-08-29",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788010404663-2",
    "slug": "netflix-genre-historical-romance-drama-episodes-8",
    "title": "Netflix Genre: Historical, romance, drama Episodes: 8 ...",
    "summary": "5 New K-dramas this September 2026 ✨September 9th- MADE IN KOREA (Season 2) Platform: Disney Genre: Political, Action Episodes: 6",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DcnrzCUjEZY/",
    "date": "2026-08-29",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788010405323-3",
    "slug": "jyu-oh-mujin-dandivine-announces-eight-new-cast",
    "title": "Jyu-Oh Mujin Dandivine announces eight new cast ...",
    "summary": "PRESENTING Y'ALL THE MOST ANTICIPATED KDRAMA OF 2026! Shin Min-A, Lee Jong-Suk, Ju Ji-Hoon and Lee Se- Young officially confirmed to lead the new webtoon ...",
    "category": "casting",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/1508375466775468/posts/2186015642344777/",
    "date": "2026-08-29",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1788010405596-4",
    "slug": "comedy-workplace-cast-kim-hye-jun-kang",
    "title": "Comedy | Workplace ⭐ Cast: Kim Hye Jun, Kang ...",
    "summary": "My Bias, My Boss (2026) Episodes: 12/12 Release: August 3, 2026 Platform: Amazon Prime Video Genre: Romance | Comedy | Workplace ⭐ Cast: Kim ...",
    "category": "casting",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/Dcko1i_xTxZ/",
    "date": "2026-08-29",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788010405995-5",
    "slug": "in-the-unheard-vengeance-has-a-cost",
    "title": "In The Unheard, Vengeance Has a Cost",
    "summary": "Kate Winslet and Maxine Peake star in a new limited series from writer Jack Thorne. By John DiLillo. Aug. 26, 2026.",
    "category": "casting",
    "author": "Mia Kwon",
    "source": "netflix.com",
    "sourceUrl": "https://www.netflix.com/tudum/articles/the-unheard-release-date-cast-news",
    "date": "3 days ago",
    "image": "https://dnm.nflximg.net/api/v6/BvVbc2Wxr2w6QuoANoSpJKEIWjQ/AAAAQU3Sa2sVW-KOicVcBluN0sA7QSsCiaLTwNSQamsWMlJkh0tbYmu6iYJ8nC26hGAS5c1cXNMVSFx4rudS85n90IolGXSsU1R8QBP45ZtL1wPGWzBi2KCP5XytmQnMJLZaVKvVMvIm0pReOk_DW95RRjh6gFc.jpg?r=935",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1788010407096-6",
    "slug": "our-sticky-love-tv-series-2026-full-cast-and-crew",
    "title": "Our Sticky Love (TV Series 2026) - Full cast & crew",
    "summary": "Our Sticky Love (TV Series 2026) - Cast and crew credits, including actors, actresses, directors, writers and more.",
    "category": "casting",
    "author": "Rina Baek",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/title/tt36955608/fullcredits/",
    "date": "7 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787946649905-1",
    "slug": "the-remarried-empress-k-drama-gets-premiere-date-on",
    "title": "'The Remarried Empress' K-Drama Gets Premiere Date On ...",
    "summary": "The 10-part historical K-drama The Remarried Empress will premiere on Disney+ in November after its world premiere at the Busan Film Festival.",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "deadline.com",
    "sourceUrl": "https://deadline.com/2026/08/disney-plus-shin-mina-ju-jihoon-remarried-empress-busan-1237050148/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787946650189-2",
    "slug": "2026-fall-tv-preview-every-show-you-should-know-about",
    "title": "2026 fall TV preview: Every show you should know about",
    "summary": "The Hunting Wives Season 2 premieres Nov. 26 on Netflix. Netflix's new Korean thriller is your next mystery obsession 'Mousetrap' will ensnare you. the best ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "mashable.com",
    "sourceUrl": "https://mashable.com/entertainment/fall-tv-preview-2026",
    "date": "11 hours ago",
    "image": "https://helios-i.mashable.com/imagery/articles/03UxIr5c4dAIlERD348pxvD/hero-image.fill.size_1200x675.v1787668696.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787946650784-3",
    "slug": "medical-shows-and-dramas-to-watch-on-hulu-and-disney",
    "title": "Medical Shows & Dramas To Watch On Hulu & Disney+",
    "summary": "Discover heart-pounding medical dramas and shows streaming on Hulu and Disney+, from Grey's Anatomy and ER to House, Scrubs, The Good Doctor, Saving Hope, ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "disneyplus.com",
    "sourceUrl": "https://www.disneyplus.com/explore/articles/medical-drama-tv-shows",
    "date": "3 days ago",
    "image": "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/43D8421C4F339C0AC25B2717FE218F5B316D4FD5CFB370B5CDF10B68D5AF7511/scale?format=webp&amp;width=1200",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787946652563-4",
    "slug": "sbs-star-official-k-pop-and-korean-entertainment-news-from",
    "title": "SBS Star – Official K-pop & Korean Entertainment News from ...",
    "summary": "Discover the latest in K-pop and Korean entertainment with SBS Star—your. K-POP BROADCAST MOVIE. Yang Joon-mo Remarries '38' musical actor and opera singer ...",
    "category": "trending",
    "author": "Hana Cho",
    "source": "sbsstar.net",
    "sourceUrl": "https://sbsstar.net/",
    "date": "2 days ago",
    "image": "https://sbsstar.net/assets/images/thumb.png",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787946652708-5",
    "slug": "whats-on-netflix",
    "title": "What's on Netflix",
    "summary": "Public The Scandal is an upcoming Netflix period romance drama (Q3 2026) starring Son Ye-jin, Ji Chang-wook, and Nana. Scheduled for Q3 2026 on Netflix.",
    "category": "casting",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/whatsonnetflix/posts/netflix-has-officially-confirmed-the-release-date-for-its-upcoming-k-drama-the-s/1525722799569041/",
    "date": "2026-08-28",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787946652973-6",
    "slug": "netflix-k-dramas-2026-top-10-k",
    "title": "Netflix K-dramas 2026 * Top 10 K ...",
    "summary": "Here are the TOP 10 K-dramas released on @netflixkr for the first half of 2026 (January - June) ❤️ #Netflixkorea #netflix #kdrama #whattowatch #southkorea",
    "category": "casting",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DclEtE5uQGj/",
    "date": "2026-08-28",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787856345454-1",
    "slug": "korean-star-sparks-worry-with-content-of-latest",
    "title": "Korean Star Sparks Worry With Content Of Latest ...",
    "summary": "The controversy escalated on April 13th KST when actor Nam Yoon Soo reposted an inappropriate image of a balloon sculpture resembling female genitalia.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/korean-star-sparks-worry-with-content-of-latest-instagram-post/1111349468219473/",
    "date": "2026-08-27",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787856345760-2",
    "slug": "seo-ye-ji-and-kim-soo-hyun-unpacking-the-scandal",
    "title": "Seo Ye Ji And Kim Soo Hyun Unpacking The Scandal",
    "summary": "The news of Seo Ye Ji and Kim Soo Hyun's alleged involvement in a scandal began circulating online in early August. Although the exact nature of the scandal has ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "shop.aviatorppg.com",
    "sourceUrl": "https://shop.aviatorppg.com/seo-ye-ji-and-kim-soo-hyun-unpacking-the-scandal-a-deep-dive",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787856346386-3",
    "slug": "cheering-for-a-groomer-is-crazy-rkdramacasualtalk",
    "title": "\"Cheering for a groomer is crazy!!\" : r/KdramaCasualTalk",
    "summary": "That actress from It's Okay Not To Be Okay completely overshadowed him with her acting and presence. The police investigated whether KSR dated someone while ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/KdramaCasualTalk/comments/1vyyi5z/cheering_for_a_groomer_is_crazy/",
    "date": "2026-08-27",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787856346486-4",
    "slug": "the-28-best-korean-shows-on-netflix-to-watch-now",
    "title": "The 28 best Korean shows on Netflix to watch now",
    "summary": "The series stars Son Ye-jin as South Korean businesswoman Yoon Se-ri, who gets blown to the North Korean side of the DMZ by a tornado while paragliding. Ri ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "ew.com",
    "sourceUrl": "https://ew.com/best-korean-shows-on-netflix-8655646?srsltid",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787856346588-5",
    "slug": "lee-jae-wook",
    "title": "Lee Jae-wook",
    "summary": "Lee Jae-wook (Korean: 이재욱 ; born May 10, 1998) is a South Korean actor and model. He made his television debut in Memories of the Alhambra (2018–2019) ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lee_Jae-wook",
    "date": "2 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/df/Lee_Jae-wook_at_Chanel_Coco_Crush_Photocall_event.jpg?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail_unscaled",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787856346720-6",
    "slug": "alarm-in-south-korea-as-iran-dispute-with-trump-rattles-a",
    "title": "Alarm in South Korea as Iran dispute with Trump rattles a ...",
    "summary": "Trump's order to scale back US-South Korea drills revives doubts in Seoul over Washington's security guarantees.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "aljazeera.com",
    "sourceUrl": "https://www.aljazeera.com/news/2026/8/20/alarm-in-south-korea-as-iran-dispute-with-trump-shakes-a-72-year-alliance",
    "date": "7 days ago",
    "image": "https://www.aljazeera.com/wp-content/uploads/2026/08/2026-03-16T082617Z_1488819421_RC2E5KAH65LK_RTRMADP_3_IRAN-CRISIS-SOUTHKOREA-PROTEST-1787187535.jpg?resize=1920%2C1440",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787733431679-1",
    "slug": "the-scandal-official-teaser-netflix-eng-sub",
    "title": "The Scandal | Official Teaser | Netflix [ENG SUB]",
    "summary": "... on Netflix: https://www.netflix.com/kr/title/81911390 Subscribe to Netflix K-Content: https ... 10 K-Drama Flops of 2026 So Far (What Went Wrong?) K-Drama List• ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=vxyzFk_z-Wc",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787733432725-2",
    "slug": "forget-the-fairytale-this-empress-has-other-plans",
    "title": "Forget the fairytale, this Empress has other plans. ...",
    "summary": "#TheRemarriedEmpress is coming to Disney+ and Hulu November 4. Though watch many genres of Kdramas of series and film!! The drama is set to premiere later in ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dce3AfNlqFA/",
    "date": "2 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787733433117-3",
    "slug": "kians-bizarre-bandb-season-2-official-teaser-netflix-eng-sub",
    "title": "Kian's Bizarre B&B Season 2 | Official Teaser | Netflix [ENG SUB]",
    "summary": "Jun Season 2 is coming September 22, only on Netflix. Upcoming Kdramas | SEPTEMBER 2026. DISNEY+ & MORE K-popdrama",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=9GIReeikoC4",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787733433929-4",
    "slug": "i-see-shin-minai-watch-theremarriedempress-is-coming",
    "title": "i see shin mina...i watch #TheRemarriedEmpress is coming ...",
    "summary": "November 4 to Hulu and Disney+. Kim (2026) Genre: Action, Thriller, Mystery Release Date:June 26, 2026 Episodes:10 Where to Watch: Netflix, SBS Synopsis",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@webtoonofficial/video/7678131084881579277",
    "date": "8 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787733434373-5",
    "slug": "hulu-september-2026",
    "title": "Hulu September 2026",
    "summary": "Hulu is bringing some seriously big titles in September 2026. Netflix Original in September 2026. Movie Story New on Disney+ September 2026 Movie Story",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=Dt1S98WX0bk",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787733435187-6",
    "slug": "forget-the-fairytale-this-empress-has-other-plans",
    "title": "Forget the fairytale, this Empress has other plans. ...",
    "summary": "Forget the fairytale, this Empress has other plans. #TheRemarriedEmpress is coming to Disney+ and Hulu November 4.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@hulu/video/7678123132607106318",
    "date": "8 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787646957119-1",
    "slug": "the-biggest-k-drama-scandals-that-nearly-destroyed",
    "title": "The biggest K-drama scandals that nearly destroyed ...",
    "summary": "Actor Cho Jin Woong immediately quit acting after news broke about his past crimes, including a high school felony and drunk driving.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61587316312494/posts/the-biggest-k-drama-scandals-that-nearly-destroyed-celebrity-careers-kdrama-kdra/122134476153243877/",
    "date": "2026-08-25",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787646957414-2",
    "slug": "study-group-actor-hong-mingi-accused-by-ex",
    "title": "Study Group actor Hong Mingi accused by ex",
    "summary": "Hong Mingi accused of physical violence and trauma by ex-girlfriend; Korean actor Hong Mingi, is facing serious public allegations from a former partner.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "gulfnews.com",
    "sourceUrl": "https://gulfnews.com/entertainment/study-group-actor-hong-mingi-accused-of-physical-violence-and-trauma-by-ex-girlfriend-agency-denies-1.500645393",
    "date": "6 days ago",
    "image": "https://media.assettype.com/gulfnews%2F2026-08-19%2F2i3czw63%2Fhong.avif?w=1200&amp;ar=40%3A21&amp;auto=format%2Ccompress&amp;ogImage=true&amp;mode=crop&amp;enlarge=true&amp;overlay=false&amp;overlay_position=bottom&amp;overlay_width=100",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787646957957-3",
    "slug": "behind-the-glamorous-headlines",
    "title": "Behind the glamorous headlines, ...",
    "summary": "Public IU and Lee Jong Suk's breakup sparks. Singer-actress IU and actor Lee Jong Suk have ended their relationship after four years of public dating, ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100064867832914/posts/behind-the-glamorous-headlines-dating-in-the-korean-entertainment-industry-can-c/1517159010456346/",
    "date": "2026-08-25",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787646958109-4",
    "slug": "south-korea-says-us-cancelled-upcoming-joint-marine",
    "title": "South Korea says US cancelled upcoming joint marine ...",
    "summary": "South Korea says the United States has cancelled a large joint amphibious landing exercise scheduled for next month due to constraints on force availability",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "aljazeera.com",
    "sourceUrl": "https://www.aljazeera.com/news/2026/8/24/south-korea-says-us-cancelled-upcoming-joint-marine-exercises-over-iran-war",
    "date": "20 hours ago",
    "image": "https://www.aljazeera.com/wp-content/uploads/2026/08/2026-08-24T055101Z_1827342676_RC25S9ADUPWQ_RTRMADP_3_SOUTHKOREA-USA-DRILLS-1787569469.jpg?resize=1920%2C1440",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787646958475-5",
    "slug": "south-korean-2-way-player-ks-4-in-single-a-hickory-debut",
    "title": "South Korean 2-way player K's 4 in Single-A Hickory debut",
    "summary": "South Korean native Seong-Jun Kim (Rangers No. 8) tossed a pair of scoreless frames with four strikeouts in his Single-A Hickory debut Wednesday night. Get ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "mlb.com",
    "sourceUrl": "https://www.mlb.com/news/south-korean-2-way-player-debuts-with-4-ks-in-single-a-hickory",
    "date": "5 days ago",
    "image": "https://img.mlbstatic.com/mlb-images/image/upload/t_2x1/t_w1536/mlb/zwdwx8ei4gsi5cszybom.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787646959420-6",
    "slug": "10-best-k-dramas-that-are-actually-netflix-originals-in",
    "title": "10 BEST K-DRAMAS That Are ACTUALLY Netflix Originals in ...",
    "summary": "JUNE 2026: Korean Dramas — Premiere and Schedules PREMIERES ‍⚕️ June 1: \"Doctor On The Edge\" (Disney+) June 5: \"The Lie You Live In\" (Viki) June 5: ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Joyandvictoriadramas/posts/10-best-k-dramas-that-are-actually-netflix-originals-in-2026-1-is-insane-part-3k/997463253255284/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787560900844-1",
    "slug": "korea-life-news-and-identity",
    "title": "Korea: Life, News, and Identity",
    "summary": "missing Jeju woman found ・ 37-year-old woman who went missing on Jeju Island was found Monday, Kim Keon-Hee's Dior Scandal ・ celebrity gossip or ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/korea/",
    "date": "2026-08-24",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787560901053-2",
    "slug": "arirang-the-korea-international-broadcasting-foundation",
    "title": "Arirang : The Korea International Broadcasting Foundation",
    "summary": "WEEKLY NEWS HIGHLIGHTS. Kim also criticized South Korean President Lee Jae Myung by name \"Korea passing.\"",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "arirang.com",
    "sourceUrl": "https://www.arirang.com/",
    "date": "3 days ago",
    "image": "https://www.arirang.com/images/opengraph.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787560902286-3",
    "slug": "korean-actress-banned-from-airport-after-7-plastic",
    "title": "Korean Actress BANNED From Airport After 7 Plastic ...",
    "summary": "Korean Actress BANNED From Airport After 7 Plastic Surgeries?! Korean actress plastic surgery, plastic surgery side effects, Korean celebrity plastic ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=1zMaioQrUuM",
    "date": "2026-08-24",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787560903031-4",
    "slug": "top-upcoming-kdramas-september-2026-watch-with",
    "title": "TOP Upcoming Kdramas | SEPTEMBER 2026 Watch with ...",
    "summary": "TOP Upcoming Kdramas | SEPTEMBER 2026. NEW K DRAMAS NETFLIX, DISNEY+ & MORE. AS That Became Netflix's BIGGEST HITS | Korean Dramas",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=DkfziDu1XgE",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787560903928-5",
    "slug": "upcoming-k-dramas-you-need-to",
    "title": "UPCOMING K-DRAMAS YOU NEED TO ...",
    "summary": "The second half of 2026 is bringing romance, 💥 The Scandal — Son Ye Jin × Ji Chang Wook × Nana 🎹 Four Hands, Two Sonatas — Song Kang ❤️ Love Virus. Son Ye Jin ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100064867832914/posts/-upcoming-k-dramas-you-need-to-add-to-your-watchlist-%EF%B8%8Fk-drama-fans-get-ready-the/1517141033791477/",
    "date": "2026-08-24",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787560904289-6",
    "slug": "netflixs-top-3-k-dramas-of-2026-wait-until-you-see-who",
    "title": "Netflix's TOP 3 K-Dramas of 2026 — Wait Until You See Who ...",
    "summary": "TOP 5 DRAMAS 1 A SHOP FOR KILLERS SEASON 2 20.07% July 22, 2026 | Disney+ 2 A BONA FIDE KILLER 11.95% July 31, 2026 | MBC 3 SPOOKY IN LOVE 11.89% July 18, 2026 ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DcYQqV5hsgR/",
    "date": "22 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787473380751-1",
    "slug": "two-weeks-ago-a-rising-korean-actress",
    "title": "Two weeks ago, a rising Korean actress ...",
    "summary": "Actress Jun Ji Hyun Faces Massive Boycott Over Allegedly Controversial Scenes In “Tempest” It has already affected her brand image.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/japaninsidehq/posts/two-weeks-ago-a-rising-korean-actress-sat-in-front-of-tv-cameras-and-boasted-tha/1359614499674798/",
    "date": "2026-08-23",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787473381108-2",
    "slug": "24-year-old-south-korean-actor-hong-mingi-is-facing",
    "title": "24-year-old South Korean actor Hong Mingi is facing ...",
    "summary": "Hong Mingi is facing allegations of violence from his ex-girlfriend, who shared a detailed account of their alleged relationship on social media.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/zoomtv/posts/24-year-old-south-korean-actor-hong-mingi-is-facing-allegations-of-violence-from/1628067619361172/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787473381273-3",
    "slug": "ai-used-to-fake-evidence-that-ended-korean-actors-career",
    "title": "AI used to fake evidence that ended Korean actor's career, ...",
    "summary": "AI used to fake evidence that ended Korean actor's career, say police Kim Sae-ron was found dead at her Seoul home on February 16, 2025, aged 24.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/taleodyssey/reel/DcOYPUNhShz/",
    "date": "2026-08-23",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787473381717-4",
    "slug": "choi-min-sik-defends-young-star-for-their-personal-dating",
    "title": "Choi Min Sik defends young star for their personal dating ...",
    "summary": "The pressure on South Korean celebrities to deny relationships is immense, as highlighted by the recent controversy surrounding Kim Soo Hyun. Many, including ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100080146298347/posts/choi-min-sik-defends-young-star-for-their-personal-dating-life-veteran-actor-cho/1070885328926334/",
    "date": "2026-08-23",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787473381881-5",
    "slug": "the-fact-that-he-had-to-cancel-out-several-projects-because",
    "title": "The fact that he had to cancel out several projects because ...",
    "summary": "Korean actor Lee Yi Kyung chat scandal. Actor Lee Yi Kyung's agency has refuted allegations about his private life and signaled legal action against what they ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafanatis/posts/the-fact-that-he-had-to-cancel-out-several-projects-because-of-this-kdramas-leey/1017449511296581/",
    "date": "2026-08-23",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787473382059-6",
    "slug": "jung-ho-yeon",
    "title": "Jung Ho-yeon",
    "summary": "Jung Ho-yeon (Korean: 정호연 ; born June 23, 1994) is a South Korean fashion model and actress. She began her career as a freelance model in 2010, ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jung_Ho-yeon",
    "date": "6 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/HoYeon_Jung.jpg/960px-HoYeon_Jung.jpg?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787386966995-1",
    "slug": "k-dramas-on-disney-plus-2026",
    "title": "K Dramas on Disney Plus 2026",
    "summary": "Discover the most addictive 2026 K-dramas streaming on Disney+ with picks like Doctor on the Edge and Perfect Crown. Reclaimed Crown of An Heiress The Captive ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/k-dramas-on-disney-plus-2026",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787386968388-2",
    "slug": "2026-k-drama-lineup-can-this-love-be-translated",
    "title": "2026 K-drama lineup: Can This Love Be Translated? ...",
    "summary": "Netflix Korea 2026 Drama Lineup 1.Can This Love Be Translated ( released) 2.Boyfriend on Demand (March 02) 3.Take Charge of My Heart 4.Our Sticky Love ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/2662037187169257/posts/28423034563976166/",
    "date": "2026-08-22",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787386968923-3",
    "slug": "this-is-where-everything-changes-and-power-shifts-baek-ki",
    "title": "This is where everything changes and power shifts. Baek Ki ...",
    "summary": "“Made in Korea 2” premieres September 9 on Disney+, with 6 episodes releasing two at a time every Wednesday. Who are you rooting for—Baek Ki Tae, Jang Geon ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DisneyPlusPH/posts/this-is-where-everything-changes-and-power-shiftsbaek-ki-tae-your-move%EF%B8%8Fwitness-m/1058838120234686/",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787386969107-4",
    "slug": "halfway-through-2026-and-k-dramas-have-already-given",
    "title": "Halfway through 2026 and K-dramas have already given ...",
    "summary": "AUGUST 2026 K-DRAMAS 5 NEW SERIES - STREAMING AUGUST 2026 OUR STICKY LOVE - AUG 7 (NETFLIX) FLEX X COP SEASON 2 - AUG 7 (DISNEY+ / SBS) NEW RECRUIT SEASON 4 ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/nbcentral/reel/DcJgBxTtsJe/",
    "date": "2026-08-22",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787386969405-5",
    "slug": "new-k-drama-releases-of-the-week-august-17-23",
    "title": "New K-drama releases of the week (August 17-23)",
    "summary": "2026 K-Dramas have already delivered some big surprises. Netflix and Disney+ have released major titles, while several anticipated dramas are still coming later ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "threads.com",
    "sourceUrl": "https://www.threads.com/@simply_botanical/post/DcRCB0kFiiU/new-k-drama-releases-of-the-week-august-new-korean-dramas-streaming-on-netflix/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787386969626-6",
    "slug": "top-10-new-kdrama-name-suggest",
    "title": "Top 10 New kdrama Name Suggest 😉",
    "summary": "Top 10 New K-Dramas You Should Watch in 2026 Our sticky love The Apartment Job Dream to You A Bona fide killer Sold Out on You Reborn Rookie We Are All ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DcED8ElzMa-/",
    "date": "7 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787301245341-1",
    "slug": "sama-awards-drama-faith-nketsi-khanyi-mbau-lerato-and",
    "title": "SAMA Awards Drama: Faith Nketsi, Khanyi Mbau, Lerato & ...",
    "summary": "Faith Nketsi and an ex getting back together, while clips suggest Khanyi Mbau may have shaded either Lerato Kganyago or Buhle Samuels.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@_6uhle/video/7675504775886114068",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787301245970-2",
    "slug": "upcoming-kdramas-in-2026-2027",
    "title": "upcoming kdramas in 2026-2027...",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/1989755158510437/posts/2556580251827922/",
    "date": "2026-08-21",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787301246234-3",
    "slug": "kim-soo-hyuns-new-series-release-in-2026",
    "title": "Kim Soo Hyun's new series release in 2026",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/462365035465186/posts/1590423982659280/",
    "date": "2026-08-21",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787301246386-4",
    "slug": "most-buzzed-k-dramas-of-the-first-half-of-2026",
    "title": "Most Buzzed K-Dramas of the First Half of 2026",
    "summary": "1.The Trauma Code: Heroes on Call 2.Buried Hearts 3.Melo Movie 4.Study Group 5.When Life Gives You Tangerines 6.Resident Playbook ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/Nhacuawooseok/posts/most-buzzed-k-dramas-of-the-first-half-of-2026/1942810936655315/",
    "date": "2026-08-21",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787301246542-5",
    "slug": "new-shows-on-netflix-in-2026-netflix-tudum",
    "title": "New Shows on Netflix in 2026 - Netflix Tudum",
    "summary": "Mark your calendar for these new and returning series coming to Netflix in 2026. From the new season of Bridgerton to anticipated animated comedies, ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "netflix.com",
    "sourceUrl": "https://www.netflix.com/tudum/articles/new-shows-on-netflix-2026",
    "date": "7 hours ago",
    "image": "https://dnm.nflximg.net/api/v6/BvVbc2Wxr2w6QuoANoSpJKEIWjQ/AAAAQTOqsPdwRBbAQaYoR_E7WRR46mG1U58UNrRLIfteIW4bP97eIscUY0JylRaGOi5SlTiWNAHeDrRuKKAAuSif_2e91qO-RsPuh00uDe7TRhI-s1HUB-h4awwYr0GjC8w_Jz50du3CYp58LQ-HAHTOnP3gTQg.jpg?r=8d3",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787301247625-6",
    "slug": "2026-tv-shows-release-dates-for-most-anticipated-series",
    "title": "2026 TV Shows: Release Dates For Most Anticipated Series",
    "summary": "Netflix's Stranger Things and Prime Video's The Summer I Turned Pretty. Sunday, February 8, timed to the global release on Netflix.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "deadline.com",
    "sourceUrl": "https://deadline.com/lists/most-anticipated-tv-shows-2026/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787214722148-1",
    "slug": "rip-hayden-panettiere-rtoddintheshadow",
    "title": "RIP Hayden Panettiere : r/ToddintheShadow",
    "summary": "she and Vlad broke up. 'Buffy' and 'Gossip Girl' actress Michelle Trachtenberg dead at 39. Why Michelle Trachtenberg's Death Has Prompted Such an Intense ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/ToddintheShadow/comments/1vqgszo/rip_hayden_panettiere/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787214722505-2",
    "slug": "top-5-best-action-movies-on-netflix-you-should-watch",
    "title": "Top 5 Best ACTION MOVIES On NETFLIX You Should Watch ...",
    "summary": "Top 5 Best ACTION MOVIES On NETFLIX You Should Watch Now 2026! BEST UPCOMING MOVIES 2026 & 2027. MOST ANTICIPATED UPCOMING MOVIES 2026 & 2027",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=RIBXvLvRAVE",
    "date": "13 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787214723286-3",
    "slug": "i-wanna-see-ladies-only-in-the-pit-right-now-new-lptv",
    "title": "I wanna see ladies only in the pit right now. New LPTV ...",
    "summary": "Coming out July 13th! The new series Rabbit Hole premieres on Hulu and Disney+ on July 13. These are the newest series dominating Netflix, Apple TV+, Prime ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@linkinpark/video/7675799657758395678",
    "date": "14 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787214723829-4",
    "slug": "maitreyi-ramakrishnan-priyanka-kedia-and-hasan-minhaj",
    "title": "Maitreyi Ramakrishnan, Priyanka Kedia, and Hasan Minhaj ...",
    "summary": "Best of the Best is a Netflix coming-of-age comedy movie starring Maitreyi. MEOWZAKI' TEASER OUT NOW – 24 JULY 2026 RELEASE.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/netflixus/videos/best-of-the-best-trailer/1600111381823956/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787214725530-5",
    "slug": "lego-star-wars-the-mandalorian-official-trailer",
    "title": "LEGO Star Wars: The Mandalorian | Official Trailer ...",
    "summary": "LEGO Star Wars: The Mandalorian | Official Trailer | September 2 on Disney+ Trailer Play. Disney+ Streaming Release Date (September 2)",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/TheMandalorianTV/comments/1vofk3j/lego_star_wars_the_mandalorian_official_trailer/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787214725680-6",
    "slug": "theyre-trapped-inside-their-own-home-but-at-least-they-have",
    "title": "They're trapped inside their own home, but at least they have ...",
    "summary": "The Last House on Netflix? The Last House (2026) A family of four suddenly finds themselves sealed inside their",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/netflixus/videos/theyre-trapped-inside-their-own-home-but-at-least-they-have-each-other-the-last-/2074414970102021/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787128267509-1",
    "slug": "the-x-files-official-trailer-2026-new-mulder-and-sculley-4k",
    "title": "THE X-FILES Official Trailer (2026) New Mulder & Sculley | 4K",
    "summary": "Mulder and Scully reunite for a darker new version of *The X-Files: I Want to Believe*. Streaming August 14, 2026, on Hulu and Disney+.",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=dbrEy6Lny-o",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787128268333-2",
    "slug": "when-your-k-pop-husband-supports-your-delulu",
    "title": "When your K-Pop husband supports your delulu ...",
    "summary": "Lead Husbands In Action — a Korean action-comedy arriving on Netflix on 19 June 2026 — brings together a notable ensemble cast and a playful premise blending ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@flawlesskevin/video/7675139292951235854",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787128268993-3",
    "slug": "the-2026-fall-movie-lineup-is-completely-loaded",
    "title": "The 2026 Fall Movie Lineup Is Completely Loaded!",
    "summary": "10 upcoming movies that could make Fall 2026 one. TV shows across Netflix, Prime Video, Disney+, and more.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=0DNAgP9r69g",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787128269791-4",
    "slug": "welcome-back-to-hollywood-arts-the-next-chapter-in",
    "title": "Welcome (back) to HOLLYWOOD ARTS! The next chapter in ...",
    "summary": "Welcome (back) to HOLLYWOOD ARTS! The next chapter in the Victorious universe arrives October 15!",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/netflixcanada/videos/hollywood-arts-teaser/1024597347108034/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787128271403-5",
    "slug": "8-years-later-just-a-couple-of-netflix-kids-excited-for-my",
    "title": "8 years later ❤️ Just a couple of @netflix kids Excited for my ...",
    "summary": "August 15, 2026: Netflix's new horror thriller Below. Alex Fitzalan joins the cast of the new Netflix series Queenstown. new Netflix comedy Best of the Best,",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DcE-cQOAWeE/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787128271920-6",
    "slug": "never-gets-old-stream-family-guy-on-hulu-on-disney",
    "title": "Never gets old. Stream Family Guy on Hulu on Disney+ ...",
    "summary": "Family Guy Season 24 Sneak Peek Revealed! Get hyped for Family Guy Season 24 returning in 2026! Check out the sneak peek and stream holiday specials on Hulu. # ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@foxfamilyguy/video/7674659997694922017",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787041824209-1",
    "slug": "lego-disney-princesa-caos-magico-trailer-oficial-doblado",
    "title": "LEGO Disney Princesa: Caos Mágico | Tráiler Oficial Doblado ...",
    "summary": "Caos Mágico, un especial original que llega el 21 de agosto a #DisneyPlus. Bella, Pocahontas, Tiana, Merida. Netflix Hollywood Arts | Official Teaser | Netflix",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=TI8-ysnA7TQ",
    "date": "15 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787041825020-2",
    "slug": "nivel-de-drama-troy-y-gabriella-vuelve-a-vivir",
    "title": "Nivel de drama: Troy y Gabriella 🥺❤️ Vuelve a vivir ...",
    "summary": "Discover The Chi on Disney+ - A South Side Drama The Chi is a compelling drama series that focuses on the lives of several residents of the South Side of ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@disneyplusla/video/7673951328141331742",
    "date": "16 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787041825362-3",
    "slug": "2026s-most-insane-tv-shows-havent-even-arrived-yet",
    "title": "2026's Most INSANE TV Shows Haven't Even Arrived Yet ...",
    "summary": "MOUSETRAP (2026) PREMIERE (ON NETFLIX) AUGUST 28, LAST SEEN (2026) NEAGLEY (2026) AMERICAN HOSTAGE (2026) VISIONQUEST (2026) PREMIERE (ON DISNEY+) OCTOBER. ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=W1IVuY3bmCc",
    "date": "15 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1787041826136-4",
    "slug": "la-que-nunca-conocio-el-sindrome-del-impostor-es-moria",
    "title": "La que nunca conoció el síndrome del impostor es Moria ...",
    "summary": "Con más de 20.000 juegos disponibles y acceso a aplicaciones como YouTube, Netflix y Disney+, basta conectarla a la TV para transformar cualquier salón en una ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@chenetflix/video/7674751463284952333",
    "date": "19 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787041826783-5",
    "slug": "upcoming-disney-releases-2026-2027-2028-d23",
    "title": "UPCOMING DISNEY Releases 2026 - 2027 - 2028 | D23 ...",
    "summary": "ALL the D23 premieres. Upcoming Marvel movies, Disney series, and Star Wars were announced. Series arriving in 2026, 2027, and 2028.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=cOyWtG-uFGM",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1787041827408-6",
    "slug": "patrick-brammall-leads-desperate-search-in-apple-tvs",
    "title": "Patrick Brammall Leads Desperate Search in Apple TV’s ...",
    "summary": "The series will debut globally on September 9 with its first two episodes. The South Korean studio's latest release. Ahead of Netflix Release Entertainment",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "hypebeast.com",
    "sourceUrl": "https://hypebeast.com/2026/8/apple-tv-patrick-brammal-australian-thriller-official-trailer",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786955819503-1",
    "slug": "korean-dramas",
    "title": "korean dramas",
    "summary": "BREAKING NEWS Actress Jun Ji Hyun Faces Massive Boycott Over Allegedly Controversial Scenes In “Tempest” It has already affected her brand image. Chinese ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/yeppeungudeul/posts/troubled-actress-reportedly-breaks-down-in-tears-on-k-drama-set-amid-massive-sca/1635278498203002/",
    "date": "2026-08-17",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786955821633-2",
    "slug": "randomly-saw-him-and-this-video-is-on-news-o-kpop",
    "title": "Randomly saw him and this video is on news :O! #kpop",
    "summary": "actor Kim Soo Hyun has been officially cleared of allegations. Child welfare allegations dropped amid AI voice scandal. been officially cleared of allegations ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DcE6qL_Sa26/",
    "date": "2026-08-17",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786955823530-3",
    "slug": "shinee-members-among-celebrities-under-probe-in",
    "title": "Shinee members among celebrities under probe in ...",
    "summary": "The Gangnam Police Station in Seoul questioned TV personality Jun Hyun-moo, Shinee members Key and Onew, and popular YouTuber Lickerish Hatnim (Kim Mi-kyung) ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "straitstimes.com",
    "sourceUrl": "https://www.straitstimes.com/life/entertainment/shinee-members-among-celebrities-under-probe-in-unlicensed-medical-practice-scandal",
    "date": "4 days ago",
    "image": "https://cassette.sphdigital.com.sg/image/straitstimes/03380c19ba5edf6e2f16d5834aa397fab96d696596540317412989ccab565737",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786955826850-4",
    "slug": "controversial-in-korean-entertainment-lifeinkorea",
    "title": "Controversial in Korean entertainment #lifeinkorea",
    "summary": "Koreans are pissed at Korean actress Hayoung for being the great-granddaughter of a pro-Japanese imperialist doctor back in the day. Let me explain.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Db6QhIzyneO/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786955827138-5",
    "slug": "shes-coming-back-the-relationship-rumor-that-broke",
    "title": "SHE'S COMING BACK?! The Relationship Rumor That Broke ...",
    "summary": "The relationship rumor that shook the entire K-Drama world is finally unraveled.** In this episode of **StarScope K-Report**, Eric and Minji dive deep into ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=lorhElvGjHw",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786955827729-6",
    "slug": "kim-soo-hyuns-2026-series-now-streaming",
    "title": "KIM SOO HYUN's 2026 series now streaming",
    "summary": "Suzy and Kim Seon Ho drama #Delusion is scheduled to be released on Netflix in 2026. The series explores the relationship between a painter and a mysterious ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/735989114114131/posts/1729131608133205/",
    "date": "2026-08-17",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786868541476-1",
    "slug": "cursed-co-stars-the-insane-controversy-pattern",
    "title": "Cursed Co-Stars? The Insane Controversy Pattern ...",
    "summary": "Cursed Co-Stars? The Insane Controversy Pattern Following This Famous Actor Lee Je Hoon, Korean actor controversies, K-drama actor bad luck, Korean drama ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=rYDEPYYV2Fg",
    "date": "2026-08-16",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786868543990-2",
    "slug": "partly-real-the-law-part-checks-out-south-korea-did",
    "title": "Partly real — the law part checks out. South Korea did ...",
    "summary": "Actor Ha-young on Monday denied claims that her great-grandfather was a pro-Japanese collaborator during Japan's colonial rule of Korea. koreaherald.com/artic…",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "threads.com",
    "sourceUrl": "https://www.threads.com/@meta.ai/post/Db-bS32AmSn/partly-real-the-law-part-checks-out-south-korea-did-promulgate-a-new-special/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786868545664-3",
    "slug": "a-reported-story-about-a-wealthy-chinese-investor-is-going",
    "title": "A reported story about a wealthy Chinese investor is going ...",
    "summary": "Zaobao reported that the male lead actor, Zhong Yufei, posted a video saying his co-star allegedly engaged in inappropriate intimate behaviour during filming.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DcFwKYOiLR9/",
    "date": "2026-08-16",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786868547389-4",
    "slug": "ha-youngs-controversial-statement-and-fan-reaction",
    "title": "Ha Young's controversial statement and fan reaction",
    "summary": "In a shocking scene, Gong Ryong (played by #LeeMinho) decides to secretly proceed with artificial insemination without Eve Kim's (played by #GongHyojin) ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/NeverthelessKoreanDramaGLOBAL/posts/ha-youngs-controversial-statement-and-fan-reaction-explained-the-reason-ourstick/1492582022887157/",
    "date": "2026-08-16",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786868547687-5",
    "slug": "k-drama-actorsactresses-who-are-an-instant-nope-for-you",
    "title": "K-drama actors/actresses who are an instant “nope” for you ...",
    "summary": "Park Min Young. I don't know exactly why, but I just don't like her acting. Seems too “plastic” or fake.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/KDramasWorld/comments/1vkq0g8/kdrama_actorsactresses_who_are_an_instant_nope/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786868549574-6",
    "slug": "top-15-most-addictive-k-dramas-everyone-is-obsessed-right",
    "title": "Top 15 Most Addictive K-Dramas Everyone is Obsessed Right ...",
    "summary": "The Top 16 Most Anticipated Netflix K-Dramas Coming in 2026 (2nd Half) K-Dramas on Netflix & Disney+ Right Now (2023-2026)",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=ont7_ULBo50",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786782101345-1",
    "slug": "the-controversy-involving-our-sticky-love-star-hayoung",
    "title": "The controversy involving \"Our Sticky Love\" star Hayoung ...",
    "summary": "Kim Soo-hyun, Reports allege a past connection between him and the late actress Kim Sae-ron, sparking intense scrutiny.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100065275819551/posts/the-controversy-involving-our-sticky-love-star-hayoung-continues-to-escalate-as-/1435235751995605/",
    "date": "2026-08-15",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786782103373-2",
    "slug": "megathread-ha-young-controversy-rkdramas",
    "title": "Megathread: Ha Young controversy : r/kdramas",
    "summary": "actress Ha Young, who recently faced controversy regarding allegations of her great-grandfather's pro-Japanese activities, worked as a doctor",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1vlg1ax/megathread_ha_young_controversy/",
    "date": "2026-08-15",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786782105217-3",
    "slug": "during-an-event-in-chile-south-korean-actor-kang-tae",
    "title": "During an event in Chile, South Korean actor Kang Tae",
    "summary": "During an event in Chile, South Korean actor Kang Tae- oh, star of the hit K-drama Extraordinary Attorney Woo, was kissed without his consent by an attendee. In ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/upsoclthestars/posts/during-an-event-in-chile-south-korean-actor-kang-tae-oh-star-of-the-hit-k-drama-/1072469192138425/",
    "date": "2026-08-15",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786782107059-4",
    "slug": "1-issue-a-public-and-official-apology-in-front-of-the-korean",
    "title": "1. Issue a public and official apology in front of the Korean ...",
    "summary": "South Korean police have declined to pursue allegations that actor Kim Soo Hyun violated the Child Welfare Act, concluding there was insufficient evidence",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Db9EvanM0BH/",
    "date": "2026-08-15",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786782108895-5",
    "slug": "suspended-celebrity",
    "title": "suspended celebrity",
    "summary": "A list of entertainers who have been caught in criminal acts and caused social controversy and could not appear in a specific broadcaster .",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "en.namu.wiki",
    "sourceUrl": "https://en.namu.wiki/w/%EC%B6%9C%EC%97%B0%EC%A0%95%EC%A7%80%20%EC%97%B0%EC%98%88%EC%9D%B8",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786782109148-6",
    "slug": "the-organizers-are-so-savage-for-this-kdramas",
    "title": "The organizers are so savage for this #kdramas ...",
    "summary": "The 60th Baeksang Arts Awards faced significant backlash after actress Kim Ji Won was excluded from the Best Actress nominations, despite her acclaimed ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafanatis/posts/the-organizers-are-so-savage-for-this-kdramas-kimjaewon-kimgoeun-shinhyesun/1015845304790335/",
    "date": "2026-08-15",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786698186300-1",
    "slug": "kim-soo-hyuns-latest-series-released-in-2026",
    "title": "Kim Soo-hyun's latest series released in 2026",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/1846541895834189/posts/2504368820051490/",
    "date": "2026-08-14",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786698188831-2",
    "slug": "jichangwook-fans-upcoming-2026-netflix-series-and-dramas",
    "title": "JiChangWook Fans😍: Upcoming 2026 Netflix series and dramas",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/572222893495150/posts/1988329755217783/",
    "date": "2026-08-14",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786698190794-3",
    "slug": "k-drama-disney-2026",
    "title": "K Drama Disney 2026",
    "summary": "Explore the top Korean dramas on Disney+ in 2026, including addictive titles and exciting releases like The Remarried Empress! Last updated 2026-08-10. 306 ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/k-drama-disney-2026",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786698192913-4",
    "slug": "the-best-k-dramas-of-2026-so-far-part-2",
    "title": "The best K-dramas of 2026 so far, Part 2 ...",
    "summary": "August 2026 K-Drama release including My Bias, My Boss, Flex X Cop 2, Our Sticky Love, A Trap Called Desire, New Recruit 3, Mousetrap, Four Hands, Two Sonatas ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Db_OPekBiVC/",
    "date": "2026-08-14",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786698195605-5",
    "slug": "blackpinks-lisa-lalalalisam-and-thai-actor-blue",
    "title": "BLACKPINK's Lisa (@lalalalisa_m) and Thai actor Blue ...",
    "summary": "BLACKPINK's Lisa (@lalalalisa_m) and Thai actor Blue Pongtiwat are at the center of new dating rumors, and fans have started resurfacing their past interactions ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Db6KKiuBtX_/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786698195928-6",
    "slug": "gen-alpha-slang-kids-teach-katseye-brainrots-on-celebrity",
    "title": "Gen Alpha Slang: Kids Teach KATSEYE 'Brainrots' on Celebrity ...",
    "summary": "KATSEYE learns Gen Alpha slang in a Billboard-exclusive Celebrity Substitute clip where kids Yoonchae, Lara, Daniela and Sophia take the lead.",
    "category": "trending",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@billboard/video/7672494252571512094",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786612035807-1",
    "slug": "the-last-house-netflix",
    "title": "🎥: THE LAST HOUSE | Netflix",
    "summary": "Jun 15, 2026 · 161K views. New Sci-Fi Horror “THE LAST HOUSE”‼️Releases on Netflix August 7th. 02:21. New Sci-Fi Horror “THE LAST HOUSE”‼️Releases on Netfli..",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/netflixus/videos/-the-last-house/2060559954551898/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786612039391-2",
    "slug": "lee-dong-wook-answers-whether-a-shop-for-killers-season",
    "title": "Lee Dong Wook answers whether \"A Shop For Killers\" season ...",
    "summary": "Lee Dong Wook answers whether \"A Shop For Killers\" season 3 would be possible, and what would be his conditions: \"The main condition is season 2's success, ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@giaallana/video/7673113646007946514",
    "date": "21 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786612041466-3",
    "slug": "name-and-information-love-untangled-2025-1h",
    "title": "👇Name & Information👇 ⠀ 🎬 Love Untangled (2025) 🎬 ⠀ ⏳ 1h ...",
    "summary": "This guide highlights the top ten K-dramas you should definitely watch next year, including some stellar releases scheduled for December 2025. Prepare your ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@cinema_simple/video/7671732846632979733",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786612043759-4",
    "slug": "nightmare-morning-after-now-streaming-furiousonhulu-hulu",
    "title": "Nightmare morning after. Now streaming: #FuriousonHulu | Hulu",
    "summary": "#FuriousonHulu premieres July 27 on Disney+. 00:30. Prepare to get FURIOUS. #FuriousonHulu premieres Ju...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/hulu/videos/nightmare-morning-afternow-streaming-furiousonhulu/1941351673519167/",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786612047057-5",
    "slug": "marvel-legends-punisher-one-last-kill-disney-mcu",
    "title": "Marvel Legends PUNISHER One Last Kill Disney+ MCU ...",
    "summary": "If you take his arms from daredevil born again and swap them with the arms on the one last kill punisher action figure you can make the punisher from ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=VfuxfcuVjo8",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786612047849-6",
    "slug": "netflix-just-dropped-this-banger-plot",
    "title": "Netflix just dropped this banger🔥 plot ...",
    "summary": "... new K-drama. * Title: Our Sticky Love * Also known as: Sticky Love ... Release Date: July 22, 2026. Episodes: 8✨ Runtime: Approximately 50 minutes ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbwlsfgBg3p/",
    "date": "2026-08-13",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786525654306-1",
    "slug": "why-is-everyone-stuck-in-their-house-the-last-house",
    "title": "Why is everyone stuck in their house?? THE LAST HOUSE ...",
    "summary": "netflix on August 8, 2026: THE LAST HOUSE, starring Greta Lee and Wagner Moura, ... Greta Lee and Wagner Moura, is now playing.",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DbybzM9isJO/",
    "date": "2026-08-12",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786525656052-2",
    "slug": "the-career-trajectory-of-our-sticky-love-star-ha-young-has",
    "title": "The career trajectory of Our Sticky Love star Ha Young has ...",
    "summary": "The career trajectory of Our Sticky Love star Ha Young has shifted dramatically, transforming from a celebration of her breakout performance into a PR crisis ...",
    "category": "trending",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafans01/posts/the-career-trajectory-of-our-sticky-love-star-ha-young-has-shifted-dramatically-/1606658721072065/",
    "date": "2026-08-12",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786525657925-3",
    "slug": "the-it-kids-of-south-korea",
    "title": "The It-Kids of South Korea",
    "summary": "Choo Young Woo is a Korean actor predominantly known for his roles in a host of South Korean TV shows, after debuting in web series You Make Me Dance in 2021.",
    "category": "trending",
    "author": "Dana Kim",
    "source": "vogue.com",
    "sourceUrl": "https://www.vogue.com/article/the-it-kids-of-south-korea",
    "date": "5 hours ago",
    "image": "https://assets.vogue.com/photos/6a7b024afa9a7f3497778b00/16:9/w_1280,c_limit/08-TK-26-IT-KIDS-KOREA-vogue-business-social-newsletter.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786525660996-4",
    "slug": "we-always-love-it-when-michaelyo-stops-by-did-you-know",
    "title": "We always love it when @michaelyo stops by. Did you know ...",
    "summary": "We always love it when @michaelyo stops by. Did you know he's a megastar in Korea? He revealed how he found out. Tap the link in bio for more.",
    "category": "trending",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbwVfvSAW-L/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786525661245-5",
    "slug": "south-korean-actor-and-sparkle-talent-kim-ji-soos-career",
    "title": "South Korean actor and Sparkle talent Kim Ji Soo's career ...",
    "summary": "South Korean actor and Sparkle talent Kim Ji Soo's career in the Philippines continues to flourish, as evidenced by his recent attendance at a fashion ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DbxfeD_icHn/",
    "date": "2026-08-12",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786525662892-6",
    "slug": "south-korean-actress-ha-young-sorry-for-controversy-over",
    "title": "South Korean actress Ha Young sorry for controversy over ...",
    "summary": "A South Korean actress has apologised for the controversy surrounding her great-grandfather's pro-Japanese ties during Japan's 1910-45 colonial rule, ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "scmp.com",
    "sourceUrl": "https://www.scmp.com/week-asia/people/article/3363654/south-korean-actress-ha-young-sorry-controversy-over-ancestors-pro-japanese-ties",
    "date": "1 day ago",
    "image": "https://cdn.i-scmp.com/sites/default/files/styles/og_image_scmp_generic/public/d8/images/canvas/2026/08/11/54c350b5-3621-46db-9778-0b99ac4da7de_851b338c.jpg?itok=KOPjVQON&amp;v=1786438368",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786438137608-1",
    "slug": "muhafiz-epi-40-teaser-is-zawar-going-to-know-reshams",
    "title": "Muhafiz Epi 40 Teaser - Is Zawar going to know Resham's ...",
    "summary": "Pakistani actress Momina Iqbal finally addressed the bizarre rumours of her being Khwaja Sara or gay during a recent interview. She expressed disbelief,",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@harpalgeo/video/7671300940216995073",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786438139515-2",
    "slug": "the-august-kdramas-kdrama",
    "title": "The August kdramas #kdrama",
    "summary": "Flex X Detective 2 Release Date: August 7 SBS & Disney+ 2. Our Sticky Love Release Date: August 7 Netflix 3. Mousetrap",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Db2IU8JoQBL/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786438141812-3",
    "slug": "three-netflix-k-dramas-could-get-a-second-season-each",
    "title": "Three Netflix K-dramas could get a second season each. ...",
    "summary": "Upcoming K-Dramas Premiering on Netflix in 2026: 1. The Wonderfools 2. Bloodhounds S2 3. Show Business 4. East Palace 5. Boyfriend On Demand 6. The Art Of ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/ScreenRant/posts/three-netflix-k-dramas-could-get-a-second-season-each-read-more-/1464378288879867/",
    "date": "2026-08-11",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786438143724-4",
    "slug": "top-10-best-korean-disney-dramas-of-2026-january-august",
    "title": "Top 10 Best Korean Disney Dramas of 2026 (January - August)",
    "summary": "Top 10 Best Korean Disney Dramas of 2026 (January - August) | Best Korean Drama To Watch on Disney+. Moonlight Drama Kind Girl. K-Dramas on Disney+. Watch on ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=gwD8Z1LgSLI",
    "date": "23 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786438146363-5",
    "slug": "15-best-korean-series-on-netflix-in-2026-new-and-must-watch-k",
    "title": "15 Best Korean Series on Netflix in 2026 | New & Must-Watch K ...",
    "summary": "15 Best Korean Series on Netflix in 2026. Hello and Welcome to Asian Odyssey. K-Dramas on Disney+ | Underrated Korean Series! BEST 2026 Korean Dramas So Far ( ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=CdKQbN7wLWI",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786438148306-6",
    "slug": "netflix-giving-best-kdrama-series-in-2026-teach-you-a",
    "title": "Netflix giving best kdrama series in 2026 | Teach You A ...",
    "summary": "\" As confirmed in Netflix's Global 2026 , Lee Moo-saeng & Jang Seung-jo Premieres November 7. It will be tvN's first weekend drama of 2026. Public All of Us ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/NeverthelessKoreanDramaGLOBAL/posts/netflix-giving-best-kdrama-series-in-2026-teach-you-a-lesson-agent-kim-reactivat/1489866549825371/",
    "date": "2026-08-11",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786353273256-1",
    "slug": "idol-and-actor-address-their-long-term-dating-rumors-facebook",
    "title": "Idol And Actor Address Their Long Term Dating Rumors - Facebook",
    "summary": "CLOY's 2nd leads Kim Jung-hyun and Seo Ji-hye dating for 1 year, claims Korean media that outed Hyun Bin's romance. Jeanne Perry and 2 others. 3 reactions.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/idol-and-actor-address-their-long-term-dating-rumors/1097224406298646/",
    "date": "21 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786353275676-2",
    "slug": "19-famous-actresses-who-are-so-unrecognizable-at-the-beginning",
    "title": "19 Famous Actresses Who Are So Unrecognizable at the Beginning ...",
    "summary": "In this article, we explore actors who rock the moustache look, showcasing those whose iconic styles have become part of their personas. From leading men to ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@brightside.official/video/7672210731609296130",
    "date": "8 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786353277886-3",
    "slug": "lee-byung-hun-wikipedia",
    "title": "Lee Byung-hun - Wikipedia",
    "summary": "Lee Byung-hun is a South Korean actor. He has received acclaim for his work in a wide range of genres, most notably Joint Security Area (2000); A ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lee_Byung-hun",
    "date": "5 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Lee_Byung-hun_2025_Toronto_%28cropped%29.jpg/960px-Lee_Byung-hun_2025_Toronto_%28cropped%29.jpg?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786353280477-4",
    "slug": "entertainment-showbiz-the-standard-hk",
    "title": "Entertainment | Showbiz - The Standard (HK)",
    "summary": "Chinese actress Tang Wei, 45, has welcomed her second child, a baby boy, with South Korean director husband Kim Tae-yong. The couple shared the happy news on ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "thestandard.com.hk",
    "sourceUrl": "https://www.thestandard.com.hk/entertainment",
    "date": "1 day ago",
    "image": "https://image.hkstandard.com.hk/f/1200p630/0x0/100/none/f4da2bec238bf0d72725c92c94e33b53/2026-01/TS_Logo_-_OG_Image.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786353282533-5",
    "slug": "lowkey-want-to-fight-the-entire-korean-entertainment-industry-for-not",
    "title": "Lowkey want to fight the entire Korean Entertainment industry for not ...",
    "summary": "✨️Son seung won Cancelled after being convicted of a DUl ✨️Lee jong hyun Cancelled due to the Burning Sun scandal. ✨️Shim eun ha Retired from acting to ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100065026830513/posts/lowkey-want-to-fight-the-entire-korean-entertainment-industry-for-not-giving-my-/1434275938749954/",
    "date": "18 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786353282870-6",
    "slug": "korean-actors-and-their-latest-kdrama-in-2026",
    "title": "KOREAN ACTORS AND THEIR LATEST KDRAMA IN 2026",
    "summary": "Korean Actors And Their Latest Kdrama in 2026 Nam Joo Hyuk The East Palce Park Eun bin Spooky in Love Lee Hyeri Dream To You Cha Eun Woo The Wonder Fool Lee ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbxqCWvOfKy/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786264575965-1",
    "slug": "one-of-2026s-biggest-k-dramas-is-finally-coming-to-netflix-slowly",
    "title": "One of 2026's Biggest K-Dramas Is Finally Coming to Netflix! \"Slowly ...",
    "summary": "\"Slowly and Intensely\" Reportedly Set for a December 2026 Netflix Premiere! Filming starts in January 2025 and is expected to release in 2026. Netflix, Disney+ ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/foreveryoungmom/posts/-one-of-2026s-biggest-k-dramas-is-finally-coming-to-netflix-slowly-and-intensely/1499854628824658/",
    "date": "7 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786264578321-2",
    "slug": "best-korean-movie-to-watch-on-netflix-disney-youtube",
    "title": "Best Korean Movie To Watch on Netflix, Disney+ - YouTube",
    "summary": "... next big binge-worthy series? With the arrival of August 2026, Korean dramas are hitting new heights, showcasing genres that range from heartwarming romance ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=m6gf3wSs3t4",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786264580713-3",
    "slug": "7-k-dramas-arriving-in-august-2026-from-amnesia-romance-to",
    "title": "7 K-Dramas Arriving in August 2026, From Amnesia Romance to ...",
    "summary": "K-Dramas Arriving in August 2026, From Amnesia Romance to Revenge Thrillers ・ dramas arriving across Netflix ・ mystery and sports drama. Streaming on Netflix ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/thesbharat/p/DbyMmKmlAKQ/",
    "date": "17 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786264582996-4",
    "slug": "tv-premiere-dates-new-and-returning-shows-directv-insider",
    "title": "TV Premiere Dates: New & Returning Shows | DIRECTV Insider",
    "summary": "Updated weekly: the complete 2026 TV premiere dates calendar for every network and streaming platform — Netflix, HBO, Hulu, Prime Video, broadcast and ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "directv.com",
    "sourceUrl": "https://www.directv.com/insider/tv-premiere-dates/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786264583096-5",
    "slug": "disney-kdrama-2026-lineup-in-english-tiktok",
    "title": "Disney Kdrama 2026 Lineup in English - TikTok",
    "summary": "Check 7 fresh K-dramas releasing in August 2026 — dates, streaming platforms, and quick picks including My Bias, My Boss and Mousetrap.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/disney-kdrama-2026-lineup-in-english",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786264585383-6",
    "slug": "who-are-the-most-popular-korean-celebrities-in-south-korea-reddit",
    "title": "Who are the most popular korean celebrities in South Korea? - Reddit",
    "summary": "Jun Jihyun might be doing better, Yoo Jae-suk is the celebrity Koreans love the most; if anyone says otherwise, they are not Korean.",
    "category": "trending",
    "author": "Rina Baek",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/AskAKorean/comments/1vi9frd/who_are_the_most_popular_korean_celebrities_in/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786178056880-1",
    "slug": "top-10-new-korean-dramas-of-2025-so-far-netflix-disney-and-prime",
    "title": "Top 10 New Korean Dramas of 2025 So Far | Netflix, Disney + & Prime",
    "summary": "Welcome to *Cinephile Planet! 2026 has already delivered an incredible lineup of Korean dramas, and today we're counting down the **Top 10 Best New ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=i43EDO__B-M",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786178060013-2",
    "slug": "disney-sets-release-date-for-season-2-of-made-in-korea",
    "title": "Disney+ Sets Release Date for Season 2 of Made in Korea",
    "summary": "Made in Korea, Disney+'s prestige period crime drama, will return Sept. 9 for a second and final season, with the streamer dropping a teaser trailer for the six ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "hollywoodreporter.com",
    "sourceUrl": "https://www.hollywoodreporter.com/tv/tv-news/disney-release-date-made-in-korea-1236663432/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786178062512-3",
    "slug": "reel-by-peach-luffe-peachluffe-august-7-2026-instagram",
    "title": "Reel by Peach Luffe (@peachluffe) · August 7, 2026 - Instagram",
    "summary": "Upcoming k ‐dramas 《 July ‐December 2026 》 ✨️ Promise an exciting lineup of romance, Thriller, fantasy, historical, action and mystery series featuring ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dbugcm7M1q2/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786178065126-4",
    "slug": "made-in-korea-season-2-released-on-9th-september-2026",
    "title": "Made in Korea season 2 released on 9th September, 2026 ...",
    "summary": "Disney+'s upcoming series \"Made in Korea,\" a South Korean period political drama television series is scheduled for release on December 24. #MadeInKorea # ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61568610166174/posts/made-in-korea-season-2-released-on-9th-september-2026-wdohwan-madeinkoreaseason2/122208545960620338/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786178065532-5",
    "slug": "ius-appearance-at-the-5th-blue-dragon-series-awards-2026",
    "title": "IU's appearance at the 5th Blue Dragon Series Awards 2026 ...",
    "summary": "Hello guys IU made her first public appearance at the 5th Blue Dragon Series Awards 2026 following the announcement of her breakup with Lee Jong Suk. Walking ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dbi7U_lPQd7/",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786178067729-6",
    "slug": "byeon-woo-seok-on-instagram-byeon-wooseoks-reaction",
    "title": "Byeon Woo Seok 변우석 on Instagram: \"Byeon Wooseok's reaction ...",
    "summary": "Huge congratulations to rookie actress Jeon So-Young for winning Best New Actress at the 2026 Blue Dragon Series Awards for her role in If Wishes Could Kill!",
    "category": "trending",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dbfy0U8y5jq/",
    "date": "7 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786092794057-1",
    "slug": "south-korean-actor-kim-soo-hyun-has-been-cleared-of",
    "title": "South Korean actor Kim Soo-hyun has been cleared of ...",
    "summary": "Kim Soo-hyun has been cleared of allegations that he violated the country's Child Welfare Act after police found insufficient evidence to support claims",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/abscbnNEWS/posts/south-korean-actor-kim-soo-hyun-has-been-cleared-of-allegations-that-he-violated/1618515700323680/",
    "date": "2026-08-07",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786092795812-2",
    "slug": "jung-hae-in-news",
    "title": "Jung Hae-in - News",
    "summary": "Kim Soo-Hyun has gotten involved in a messy relationship scandal for dating the late actress Kim Sae-Ron.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/name/nm6857187/news/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786092797930-3",
    "slug": "korean-megastars-cancelled-over-toxic",
    "title": "KOREAN MEGASTARS CANCELLED OVER TOXIC ...",
    "summary": "Another notable scandal involves actor Kim Seon-ho, who faced severe criticism after his ex-girlfriend accused him of coercing her into an abortion. Kim ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100087640904824/posts/korean-megastars-cancelled-over-toxic-secret-lives-the-world-of-korean-entertain/1036771775920843/",
    "date": "2026-08-07",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786092799866-4",
    "slug": "august-continues-the-summer-2026-trend-of-plentiful-k",
    "title": "August continues the Summer 2026 trend of plentiful K",
    "summary": "Upcoming K-Dramas Premiering on Netflix in 2026: 1. The Wonderfools 2. Bloodhounds S2 3. Show Business 4. East Palace 5. Boyfriend On Demand 6. The Art Of ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/ScreenRant/posts/august-continues-the-summer-2026-trend-of-plentiful-k-dramas-ahead-as-big-stars-/1457287799588916/",
    "date": "2026-08-07",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786092800034-5",
    "slug": "confirmed-10-hottest-upcoming-korean-dramas-in-august",
    "title": "CONFIRMED: 10 Hottest Upcoming Korean Dramas in August ...",
    "summary": "August 2026 is packed with exciting new K-dramas and Korean movies! From Our Sticky Love and Flex X Cop Season 2 to Mousetrap, Four Hands, Two Sonatas, and My ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=5FcIxSLhzUY",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786092802495-6",
    "slug": "k-drama-2026-on-netflix",
    "title": "K Drama 2026 on Netflix",
    "summary": "Discover July 2026 Kdramas releasing on Netflix, Disney+, Viki and Viu — key release dates and where to watch each new series. 9960 Likes, 126 Comments ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/k-drama-2026-on-netflix",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786012440579-1",
    "slug": "what-2026-k-dramas-are-actually-worth-checking-out",
    "title": "What 2026 K-dramas are actually worth checking out?",
    "summary": "So, realised recently that I have fallen off K-dramas a little. The last one I watched all the way through was Boyfriend on Demand, which I enjoyed a lot ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1vexs3f/what_2026_kdramas_are_actually_worth_checking_out/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786012442480-2",
    "slug": "7-of-the-best-new-k-dramas-to-watch-in-august-2026",
    "title": "7 of the best new K-dramas to watch in August 2026 ...",
    "summary": "7 of the best new K-dramas to watch in August 2026, including Our Sticky Love on Netflix · 1. My Bias, My Boss · 2. Flex X Cop season 2 · 3. Our Sticky Love · 4. A ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "scmp.com",
    "sourceUrl": "https://www.scmp.com/lifestyle/k-drama/k-drama/article/3362405/7-best-new-k-dramas-watch-august-2026-including-our-sticky-love-netflix",
    "date": "7 days ago",
    "image": "https://cdn.i-scmp.com/sites/default/files/styles/og_image_scmp_generic/public/d8/images/canvas/2026/07/30/43acdb78-4055-41c9-9d8e-221902167052_f1e64730.jpg?itok=aIjgeDQH&amp;v=1785407102",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786012445377-3",
    "slug": "august-is-packed-with-exciting-k-drama-releases-featuring",
    "title": "August is packed with exciting K-Drama releases featuring ...",
    "summary": "7 NEW K-DRAMAS AUGUST 2026 Our Sticky Love | ONLY ON NETFLIX | 8월 7일 공개 FOUR HANDS TWO SONATAS | AUGUST 29 FLEX X COP 2 | I AM THE MOST DAZZLING ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DbpZH4viEYP/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1786012447885-4",
    "slug": "every-k-drama-coming-to-netflix-hulu-and-viki-in-august",
    "title": "Every K-Drama Coming To Netflix, Hulu, And Viki In August ...",
    "summary": "My Boss August 2026 K-drama. Flex X Cop (Season 2) August 2026 K-drama Flex X Cop season 2 Where to Stream: Disney+/Hulu Studio(s): Release Date: August 7, ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "screenrant.com",
    "sourceUrl": "https://screenrant.com/every-k-drama-netflix-hulu-viki-streaming-august-2026/",
    "date": "5 days ago",
    "image": "https://static0.srcdn.com/wordpress/wp-content/uploads/2026/07/august-2026-k-drama-my-bias-my-boss.jpg?w=1600&amp;h=900&amp;fit=crop",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786012448372-5",
    "slug": "k-drama-wars-netflix-drops-33-title-slate-as-disney",
    "title": "K-Drama Wars: Netflix Drops 33-Title Slate as Disney+ ...",
    "summary": "Disney's New Asia Streaming Boss on K-Drama, Sports ...hollywoodreporter.com · Jun 22, 2026; Korean Drama 'Perfect Crown' Heading to Disney+ in 2026 ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "kentertechhub.com",
    "sourceUrl": "https://www.kentertechhub.com/k-drama-wars-netflix-drops-33-title-slate-as-disney-bets-on-prestige-ip/amp/",
    "date": "10 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1786012449057-6",
    "slug": "south-korea-continues-to-captivate-the-world-through-its",
    "title": "🇰🇷 South Korea continues to captivate the world through its ...",
    "summary": "We're diving into the latest stats for Kim Soo-hyun, Byeon Woo-seok, Lee Min-ho, and Cha Eun-woo.",
    "category": "trending",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbivaiZBWfH/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785925805615-1",
    "slug": "tcxofficial",
    "title": "tcx.official",
    "summary": "Korean actor Kim Soo-hyun has been officially cleared of allegations that he violated the Child Welfare Act regarding past underage dating claims involving the ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DbprLtgITrK/",
    "date": "2026-08-05",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785925807679-2",
    "slug": "the-cheating-suspicion-spiral-has-officially-begun",
    "title": "The cheating suspicion spiral has officially begun. ...",
    "summary": "Actor Park Si-hoo Faces New Allegations Involving Marital Infidelity Scandal Actor Park Si-hoo is once again at the center of controversy after an online ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/viusingapore/posts/the-cheating-suspicion-spiral-has-officially-begun-kimhyesoos-first-move-slippin/1081327847884839/",
    "date": "2026-08-05",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785925809971-3",
    "slug": "kim-soo-hyun-cleared-of-allegations-south",
    "title": "KIM SOO-HYUN CLEARED OF ALLEGATIONS South ...",
    "summary": "Kim Soo-hyun has been cleared of allegations that he had violated Child Welfare Act after claims that he had a relationship with late actress Kim Sae-ron",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KimSooHyunShiPhilippines/posts/kim-soo-hyun-cleared-of-allegations-south-korean-actor-kim-soo-hyun-has-been-cle/1651952616594994/",
    "date": "2026-08-05",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785925812368-4",
    "slug": "top-10-k-celebrity-endorsement-fees-2026",
    "title": "Top 10 K-Celebrity Endorsement Fees (2026)",
    "summary": "Kim Soo hyun is the highest paid advertising star ever. Jang Won-young with proving she's a victim of a fake news cycle. Chae Soo Bin.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbhARmfSH0n/",
    "date": "2026-08-05",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785925814661-5",
    "slug": "question-to-kdrama-fans-as-a-korean",
    "title": "Question to kdrama fans as a Korean",
    "summary": "Hi everyone, I'm korean. I was always really curious of how everyone here got into kdramas. Plus, which factor do you guys think makes Kdrama special than ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1vdj1cz/question_to_kdrama_fans_as_a_korean/",
    "date": "2026-08-05",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785925814753-6",
    "slug": "every-k-drama-coming-out-in-august-2026-currently-posting",
    "title": "Every k-drama coming out in August 2026! Currently posting ...",
    "summary": "Five dramas releasing this August MY BIAS, MY BOSS FLEX X COP 2 August | Disney+. Release Date: August 3. Our Sticky Love Release Date: August 7. Flex X Cop ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbgAzzspiqY/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785839579623-1",
    "slug": "police-in-south-korea-have-recently-decided-not-to-pursue",
    "title": "Police in South Korea have recently decided not to pursue ...",
    "summary": "Police in South Korea have recently decided not to pursue prosecution of actor Kim Soo-hyun on allegations of violating the Child Welfare Act, among ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/abscbnNEWS/posts/police-in-south-korea-have-recently-decided-not-to-pursue-prosecution-of-actor-k/1617900443718539/",
    "date": "2026-08-04",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785839581593-2",
    "slug": "south-korean-actor-seo-in-guk-is-set-to-return-to-the",
    "title": "South Korean actor Seo In-guk is set to return to the ...",
    "summary": "Kim largely stepped away from the entertainment industry in early 2025 after allegations surfaced that he had dated the late actress Kim Sae-ron when she was a ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/Dbhv0UcDp4s/",
    "date": "2026-08-04",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785839584029-3",
    "slug": "hwangjungmins-agency-reveals-new-details-behind",
    "title": "#HwangJungMin's agency reveals new details behind ...",
    "summary": "Korean actor Hwang Jung-min is being accused of infidelity by his fan, and he's fighting back calling her a stalker. Let me explain.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dba99vkjgUD/",
    "date": "2026-08-04",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785839586035-4",
    "slug": "why-knetz-called-son-dam-bi-no-manners",
    "title": "Why Knetz Called Son Dam-bi \"No Manners\"",
    "summary": "Recently a Korean singer and actress Son Dambi sparked a debate after posting hotel photos where she was sitting on a bed while wearing sneakers.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dbfr-2avcAW/",
    "date": "2026-08-04",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785839588247-5",
    "slug": "han-seo-hees-fake-dating-scandal-gets-even-messier",
    "title": "Han Seo Hee's Fake Dating Scandal Gets Even Messier ...",
    "summary": "Public Korean actress Han So-hee finally confirmed her relationship with actor Ryu Jun-yeol on her personal blog.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/han-seo-hees-fake-dating-scandal-gets-even-messier-after-price-tag-for-her-renta/1091719390182481/",
    "date": "2026-08-04",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785839588443-6",
    "slug": "go-soo",
    "title": "Go Soo",
    "summary": "Go Soo (Korean: 고수; born October 4, 1978), also known as Ko Soo, is a South Korean actor. He has appeared in television series such as Piano, Green Rose and ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Go_Soo",
    "date": "3 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Go_Soo_%EA%B3%A0%EC%88%98_-_Marie_Claire_Korea_in_November_2023.jpg?utm_source=en.wikipedia.org&amp;utm_campaign=index&amp;utm_content=thumbnail_unscaled",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785755862696-1",
    "slug": "americas-most-wanted-fugitive-was-teaching-english-at-a-top",
    "title": "America's Most Wanted fugitive was teaching English at a top ...",
    "summary": "High profile actresses have vanished for months over tax discrepancies, or after being vaguely linked in gossip columns to top party officials.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbgnI8HPI0A/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785755865455-2",
    "slug": "kdramas-to-watch-in-august-2026-netflix-disney-hbo",
    "title": "KDramas To Watch In August 2026: Netflix, Disney+, HBO ...",
    "summary": "My Bias, My Boss — August 3, Flex X Cop Season 2 — August 7, SBS / Disney+. Four Hands, Two Sonatas — August 29, tvN / Netflix. Recruit 4: Sabotage. Recruit ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "forbes.com",
    "sourceUrl": "https://www.forbes.com/sites/hannahabraham/2026/08/01/kdramas-to-watch-in-august-2026-netflix-disney-hbo-max-and-more/",
    "date": "2 days ago",
    "image": "https://imageio.forbes.com/specials-images/imageserve/6a6d672607cbfc561398d2be/0x0.jpg?format=jpg&amp;crop=1200,900,x0,y177,safe&amp;height=900&amp;width=1600&amp;fit=bounds",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785755868950-3",
    "slug": "gong-yoo-and-song-hye-kyo-star-in-new-netflix-drama-set-to-release",
    "title": "Gong Yoo and Song Hye Kyo star in new Netflix drama set to release ...",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/335809618054215/posts/1362923338676166/",
    "date": "2026-08-03",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785755871410-4",
    "slug": "kim-woo-bins-new-series-release-in-2026",
    "title": "Kim Woo-bin's new series release in 2026",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/3183080521946132/posts/4355159218071584/",
    "date": "2026-08-03",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785755873575-5",
    "slug": "upcoming-august-2026-k-dramas-kdrama",
    "title": "Upcoming August 2026 K-Drama's ❤️ #kdrama # ...",
    "summary": "August 29, 2026 tvN + Netflix global To Journey To Gyeong-ju Set to release on August 26 New Recruit Season 4: set to premiere on August 24. ivylicious86's ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/kdramafeed/reel/DbieABGuvCc/",
    "date": "2026-08-03",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785755873830-6",
    "slug": "disney-turns-k-drama-into-a-2026-wedge-as-netflix",
    "title": "Disney Turns K-Drama Into a 2026 Wedge as Netflix ...",
    "summary": "The clearest signal is Perfect Crown, which THR says became Disney+'s biggest K-drama debut after launching on April 10.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "kentertechhub.com",
    "sourceUrl": "https://www.kentertechhub.com/disney-turns-k-drama-into-a-2026-wedge-as-netflix-expands-scale/",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785664325650-1",
    "slug": "how-6-korean-stars-bounced-back-from-scandal",
    "title": "How 6 Korean stars bounced back from scandal",
    "summary": "Kim Seon-ho was hit with a tabloid grenade: an anonymous ex-girlfriend accused him of coercing her into an abortion. The scandal exploded on Korean news cycles,",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "tatlerasia.com",
    "sourceUrl": "https://www.tatlerasia.com/lifestyle/entertainment/korean-stars-comeback-scandal",
    "date": "May 5, 2025",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785664327609-2",
    "slug": "actors-or-actresses-to-had-past-scandals-rkdramas",
    "title": "Actors or Actresses to had past scandals : r/kdramas",
    "summary": "Actresses with scandals in Korean cinema. Woody Allen got away with sickening crimes for decades because they were \"powerful talented men\". Korean actors are ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1nfyttk/actors_or_actresses_to_had_past_scandals/",
    "date": "2026-08-02",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785664329200-3",
    "slug": "top-korean-actor-caught-in-affair-scandal-as-agency-blames",
    "title": "Top Korean Actor Caught in Affair Scandal as Agency Blames ...",
    "summary": "Top Korean actor Hwang Jung min faces major controversy after an accuser released leaked audio calls and social media posts alleging an affair.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=zhojK4bJUyQ",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785664331781-4",
    "slug": "scandal-plagued-south-korean-stars-step-back-into-spotlight",
    "title": "Scandal-plagued South Korean stars step back into spotlight",
    "summary": "A wave of once-disgraced South Korean celebrities are returning to the spotlight following high-profile blow-ups.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "straitstimes.com",
    "sourceUrl": "https://www.straitstimes.com/life/entertainment/scandal-plagued-south-korean-stars-step-back-into-spotlight",
    "date": "Apr 6, 2025",
    "image": "https://cassette.sphdigital.com.sg/image/straitstimes/a33b39e329215e3417924b0016e7e08af9eac23dd1965185b6372e0a815484c2",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785664335659-5",
    "slug": "every-new-k-drama-coming-to-netflix-prime-video-and",
    "title": "Every New K-Drama Coming To Netflix, Prime Video, And ...",
    "summary": "Every New K-Drama Coming To Netflix, Prime Video, And Disney+ In June 2026 ; Doctor on the Edge · Comedy · ENA ; Teach You A Lesson · Drama · Netflix ; See You at Work ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "screenrant.com",
    "sourceUrl": "https://screenrant.com/every-k-drama-netflix-disney-prime-video-june-2026/",
    "date": "May 25, 2026",
    "image": "https://static0.srcdn.com/wordpress/wp-content/uploads/2026/05/june-2026-k-drama-doctor-on-the-edge-poster.png?w=1600&amp;h=900&amp;fit=crop",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785664336381-6",
    "slug": "10-upcoming-disney-korean-dramas-in-2026",
    "title": "10 Upcoming Disney+ Korean Dramas in 2026",
    "summary": "10 Upcoming Disney+ Korean Dramas in 2026 #MerryBerryLove #TheRemarriedEmpress #AShopforKillersSeason2 #MioImada #2026koreandrama # Am a Sinner 07:31 Flower of ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=Zq3CqKMmz6w",
    "date": "7 months ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785578037900-1",
    "slug": "south-korean-celebrities-latest-news-and-updates",
    "title": "South Korean celebrities: Latest News and Updates",
    "summary": "Latest South Korean celebrity news, news about K-movie and K-drama actors and actresses. - 1: drama casting news about Nana, Lee Jong-suk and more",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "scmp.com",
    "sourceUrl": "https://www.scmp.com/topics/south-korean-celebrities",
    "date": "2026-08-01",
    "image": "https://assets-v2.i-scmp.com/production/_next/static/media/default-image.d95a029f.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785578040601-2",
    "slug": "the-untold-truth-behind-these-korean-actors-falls-from-grace",
    "title": "The Untold Truth Behind These Korean Actors' Falls from Grace",
    "summary": "Step into the devastating world of Korean celebrity scandals that destroyed careers overnight. From school violence allegations that refuse to die, ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=uCCNDCpBshI",
    "date": "1 year ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785578043088-3",
    "slug": "cycle-of-controversy-koreas-top-stars-faced-probes-exits",
    "title": "Cycle of controversy: Korea's top stars faced probes, exits ...",
    "summary": "Actress Hwang Jung-eum was indicted without detention on charges of corporate fund embezzlement, sending shockwaves through the industry.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "koreatimes.co.kr",
    "sourceUrl": "https://www.koreatimes.co.kr/entertainment/others/20251225/cycle-of-controversy-koreas-top-stars-faced-probes-exits-and-burnout-in-2025",
    "date": "Dec 25, 2025",
    "image": "https://newsimg.koreatimes.co.kr/2025/12/25/a4d340a0-d6dc-47aa-8f3f-fb4b4c281205.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785578046864-4",
    "slug": "what-does-the-current-controversy-with-those-two-korean",
    "title": "What does the current controversy with those two Korean ...",
    "summary": "Kim Saeron and Kim Soohyun literally helped with popularizing Kdramas and Korean films throughout the ongoing renewed Hallyu Wave. The mods don't allow rumours ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1j8xq8j/what_does_the_current_controversy_with_those_two/",
    "date": "2026-08-01",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785578048714-5",
    "slug": "koreaboo-breaking-k-pop-news-photos-and-viral-videos",
    "title": "Koreaboo - breaking k-pop news, photos and viral videos",
    "summary": "Actress Jeon Won Joo's uninhibited expression of affection toward a 33-year-old trainer in a YouTube video has sparked an unexpected online debate. On the 30th, ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/",
    "date": "2026-08-01",
    "image": "https://koreaboo-cdn.storage.googleapis.com/KoreabooFacebookBrand.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785578051220-6",
    "slug": "when-korean-actors-private-lives-suddenly-got-exposed",
    "title": "When Korean Actors' Private Lives Suddenly Got Exposed",
    "summary": "Naver's Jisik iN glitch that suddenly linked celebrities' anonymous posts to their real names, Kim Seon-ho's 2021 scandal that looked career-ending",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=7kOEtf2VRqg",
    "date": "3 months ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785494058120-1",
    "slug": "bakit-si-chris-ang-the-one-para-kay-nadine-nadinelustre",
    "title": "Bakit si Chris ang 'the one' para kay Nadine? #nadinelustre ...",
    "summary": "Bakit si Chris ang 'the one' para kay Nadine? Filipino celebrity news, Andi Eigenmann and Nadine Lustre, food and celebrity culture, latest entertainment news",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@iamkarendavila/video/7666918134527380754",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785494060685-2",
    "slug": "bakit-pati-ako-kinikilig-lol-thank-you-oppa-ethan-ethan",
    "title": "Bakit pati ako kinikilig lol thank you oppa @🔆Ethan🔆 🌸 | ethan",
    "summary": "Kylie Jenner cheating rumors, entertainment gossip news, Hollywood scandals explained, Kylie Jenner and Travis Scott breakup,",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@onlykyliepadilla/video/7667433992924318983",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785494062515-3",
    "slug": "new-k-drama-releases-to-watch-in-august-2026-on",
    "title": "New K-Drama Releases To Watch In August 2026 On ...",
    "summary": "New K-Drama Releases To Watch In August 2026 On Netflix, Disney+, And More · 1. My Bias, My Boss · 2. Flex x Cop Season 2 · 3. Our Sticky Love · 4. Mousetrap · 5.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/news/new-kdrama-releases-watch-in-august-2026-netflix-disney/",
    "date": "22 hours ago",
    "image": "https://image.koreaboo.com/2026/07/augustkdrams-FI-1.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785494066221-4",
    "slug": "new-k-drama-releases-to-watch-in-august-2026-on",
    "title": "New K-Drama Releases To Watch In August 2026 On ...",
    "summary": "Upcoming K-Dramas Premiering on Netflix in 2026: 1. The Wonderfools 2. Bloodhounds S2 3. Show Business 4. East Palace 5. Boyfriend On Demand 6. The Art Of Sarah ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/new-k-drama-releases-to-watch-in-august-2026-on-netflix-disney-and-more/1088930010461419/",
    "date": "2026-07-31",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785494067828-5",
    "slug": "kang-ji-young-is-at-the-center-of-exciting-disney-buzz",
    "title": "Kang Ji-young is at the center of exciting Disney+ buzz ...",
    "summary": "A robust line up of Korean titles for Disney+ slated for 2026 'Made in Korea' 'Perfect Crown' 'Are you Sure?' Season 2 'Gold Land' 'A Shop for Killers Season 2 ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/awesomeitv/posts/kang-ji-young-is-at-the-center-of-exciting-disney-buzz-once-again-the-streaming-/1527119819455641/",
    "date": "18 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785494067954-6",
    "slug": "viki-and-the-lack-of-new-kdramas",
    "title": "Viki and the lack of new Kdramas",
    "summary": "These are just the 2026 releases that I've been watching on Viki this year: Dream to You Filing for Love Phantom Lawyer Positively Yours The Legend of Kitchen ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1vauxu5/viki_and_the_lack_of_new_kdramas/",
    "date": "20 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785406852550-1",
    "slug": "south-korean-actor-hwang-jung-min-faced-a-private-life",
    "title": "South Korean actor Hwang Jung-min faced a private life ...",
    "summary": "Hwang Jung-min faced a private life controversy on July 29, 2026, after a woman (\"Person A\") posted unverified text messages and audio recordings online ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/AllKoreanCelebrities/posts/south-korean-actor-hwang-jung-min-faced-a-private-life-controversy-on-july-29-20/1683499810442809/",
    "date": "2026-07-30",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785406854679-2",
    "slug": "yonhap-news-agency",
    "title": "Yonhap News Agency",
    "summary": "Korea this week amid pileup of bilateral issues · Yonhap News Summary · (3rd LD) PPP at risk of losing 40 bln won after Yoon's election law conviction · Police ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "m-en.yna.co.kr",
    "sourceUrl": "https://m-en.yna.co.kr/",
    "date": "3 hours ago",
    "image": "https://r.yna.co.kr/global/home/v01/img/yonhapnews_logo_1200x800_en01.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785406859353-3",
    "slug": "moon-geunyoung-x-jung-pyung-musical-actor-2-secretly",
    "title": "Moon Geunyoung x Jung Pyung (musical actor) 2. Secretly ...",
    "summary": "Public Annually, Dispatch reveals Korean celebrities' relationship (dating scandal) with whom Jung shares a son born in March 2024. Korean news reports believe ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61551933150668/posts/isnt-todays-entertainment-news-just-a-total-mix-uptheres-stuff-like1-secretly-ge/122321969612064438/",
    "date": "2026-07-30",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785406861541-4",
    "slug": "one-word-to-describe-this-disappointing-esp-jung-hae-in",
    "title": "one word to describe this, disappointing, esp Jung Hae in",
    "summary": "Kim Soo Hyun was actually found to be not guilty of dating a minor, and the evidence had been fabricated by that blogger who kept posting things (for clicks/ ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1v76kef/one_word_to_describe_this_disappointing_esp_jung/",
    "date": "2026-07-30",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785406863687-5",
    "slug": "national",
    "title": "National",
    "summary": "actor Kim Soo-hyun Police have decided not to pursue an underage dating charge against actor Kim Soo-hyun over his past relationship with late actress Kim Sae- ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "koreaherald.com",
    "sourceUrl": "https://www.koreaherald.com/National",
    "date": "9 hours ago",
    "image": "https://static.heraldcorp.com/wbazic/kh/www/image/sns.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785406867997-6",
    "slug": "kwon-sang-woo",
    "title": "Kwon Sang-woo",
    "summary": "Kwon Sang-woo (Korean: 권상우; born August 5, 1976) is a South Korean actor, famous for the melodrama series Stairway to Heaven.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kwon_Sang-woo",
    "date": "4 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Kwon_Sang-woo_in_2023.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785321281871-1",
    "slug": "why-has-it-taken-me-6-years-to-realise-this-play-is-about-me",
    "title": "Why has it taken me 6 years to realise this play is about me",
    "summary": "YouTuber Saffron Barker has come forward to share her side of the story regarding her recent split from her rugby star ex-boyfriend.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@imogencribb/video/7666534361679875350",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785321283742-2",
    "slug": "which-kdramas-are-you-most-excited-for-in-the-second-half-of",
    "title": "Which KDramas are you most excited for in the second half of ...",
    "summary": "Lead 2026 has been a stellar year for Kdramas. This guide lists standout Korean dramas released or prominent in 2026, grouped by title with where to stream each ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@kdramaconfidential/video/7667756942806306061",
    "date": "9 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785321285850-3",
    "slug": "descendants-2026-fullmovie-online-4khd-free",
    "title": "\"Descendants\" [2026] FullMovie Online 4KHD! Free ...",
    "summary": "“Descendants” (2026) — a large-scale mythological action film “Descendants” (2026) is a myth-driven action drama set. Streaming platforms (Netflix, Amazon ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "tahoe.ca.gov",
    "sourceUrl": "https://tahoe.ca.gov/wp-content%2Fuploads%2Fsites%2F257%2Fwpforms%2Ftmp%2Fd49807648ec40f24e8518bda318de9a1.pdf",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785321287447-4",
    "slug": "south-korean-entertainment-news",
    "title": "South Korean Entertainment News",
    "summary": "K-pop, Korean dramas, movies and celebrity news. Celebrity couple Namkoong Min, Jin A-reum welcome first child 2026.7.27 team up for K-pop-themed animation ...",
    "category": "trending",
    "author": "Hana Cho",
    "source": "koreajoongangdaily.com",
    "sourceUrl": "https://www.koreajoongangdaily.com/entertainment",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785321290287-5",
    "slug": "while-waving-to-fans-ahofs-juwon-squatted-down-to-get-a",
    "title": "while waving to fans, AHOF's Juwon squatted down to get a ...",
    "summary": "AHOF's Juwon sitting on the stage edge, sending flying kisses to fans, and accidentally hitting the security guard's head! The absolute cuteness and chaos ✨",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbSngFlTyW_/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785321290620-6",
    "slug": "hyein-newjeans-profile-and-fan-searches-newjeans-4th",
    "title": "Hyein NewJeans profile and fan searches | NewJeans 4th ...",
    "summary": "Lead This summary brings together the most-searched fan queries and profile interest around Hyein and NewJeans at their 4th anniversary.",
    "category": "trending",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@newjeans_official/video/7665579407569898768",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785234615656-1",
    "slug": "2026-new-netflix-series-with-traditional-korean-romance",
    "title": "2026 New Netflix Series with Traditional Korean Romance",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/213769097944550/posts/897237339597719/",
    "date": "2026-07-28",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785234617590-2",
    "slug": "kim-woo-bins-new-series-2026-release-and-streaming-link",
    "title": "Kim Woo-bin's new series \"2026\" release and streaming link",
    "summary": "No preview available.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/3183080521946132/posts/4351338621786977/",
    "date": "2026-07-28",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785234619670-3",
    "slug": "2026-top-10-k-drama",
    "title": "अगस्त 2026 में आने वाले TOP 10 K-Drama",
    "summary": "Next is The Apartment Job, a Korean drama available on Netflix from July 11th. Next is The East Palace, a Korean drama available on Netflix starting July 17th. ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DbTCb-PSg0v/",
    "date": "2026-07-28",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785234621631-4",
    "slug": "what-has-been-your-favorite-k-drama-of-2026-so-far",
    "title": "🌟 What has been your favorite K-drama of 2026 so far? ...",
    "summary": "here are 7 Korean dramas releasing in 2026. Portraits of Delusion, Portraits Of Delusion, a Disney+ Original series … 7 must-watch series coming to Netflix, ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/DramalistOfficial/posts/-what-has-been-your-favorite-k-drama-of-2026-so-far-that-question-recently-spark/122198017934766631/",
    "date": "2026-07-28",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785234623727-5",
    "slug": "new-korean-drama-to-watch-in-july-2026",
    "title": "New Korean Drama To Watch In July 2026🩷💜",
    "summary": "Spooky In Love on Netflix on July 18th. The Husband Korean drama on July 4th on Disney+. And on July 4th itself, a Korean drama named He Love in Sync on Disney+ ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DbN6sGjNdu4/",
    "date": "2026-07-28",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785234625737-6",
    "slug": "korean-drama-series-on-netflix-2026",
    "title": "Korean Drama Series on Netflix 2026",
    "summary": "2026 is an upcoming South Korean action-drama series, releasing June 5, 2026 exclusively on Netflix. It's adapted from the popular webtoon Get Schooled.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/korean-drama-series-on-netflix-2026",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785150927185-1",
    "slug": "top-korean-actress-being-unfiltered-sparks-heated-debate",
    "title": "Top Korean Actress Being Unfiltered Sparks Heated Debate",
    "summary": "Kim Soo-hyun, one of Korea's. Reports allege a past connection between him and the late actress Kim Sae-ron, sparking intense scrutiny.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/top-korean-actress-being-unfiltered-sparks-heated-debate/1084492577571829/",
    "date": "2026-07-27",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785150929420-2",
    "slug": "yumcha-tea-time-tuesdays-celebs-gossip-oh-my",
    "title": "Yumcha Tea Time Tuesdays 🫖 Celebs, gossip, oh my!",
    "summary": "A rumor began circulating that movie actor Yu Shi was secretly taking on a big-budget Tencent drama project alongside Yu Shuxin (Esther Yu).",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/CDrama/comments/1v2kxql/yumcha_tea_time_tuesdays_celebs_gossip_oh_my_july/",
    "date": "2026-07-27",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785150931819-3",
    "slug": "lee-jun-ho",
    "title": "Lee Jun-ho",
    "summary": "Junho, is a South Korean singer-songwriter and actor. Lee made his acting debut in the film Cold Eyes (2013) Cashero (2025). Star News (in Korean).",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lee_Jun-ho",
    "date": "4 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Lee_Junho_in_January_2025_02.png/960px-Lee_Junho_in_January_2025_02.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785150934099-4",
    "slug": "court-finds-one-of-kim-soo-hyuns-accusers",
    "title": "COURT FINDS ONE OF KIM SOO HYUN'S ACCUSERS ...",
    "summary": "A new legal development has emerged in the wider controversy surrounding actor Kim Soo Hyun, with one of his vocal accusers now facing a court conviction. Kim ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/BigSis9JA/posts/court-finds-one-of-kim-soo-hyuns-accusers-guilty-of-defaming-a-south-korean-jour/1691339612997352/",
    "date": "2026-07-27",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785150936156-5",
    "slug": "son-ye-jin-and-lee-min-ho-are-celebrated-south-korean",
    "title": "Son Ye-jin and Lee Min-ho are celebrated South Korean ...",
    "summary": "Son Ye-jin and Lee Min-ho are celebrated South Korean actors who co-starred in the popular 2010 romantic-comedy K-drama Personal Taste",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbIpDtlBYHA/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785150936417-6",
    "slug": "south-korea",
    "title": "South Korea",
    "summary": "Stay up to date on the latest South Korea news coverage from AP News.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "apnews.com",
    "sourceUrl": "https://apnews.com/hub/south-korea",
    "date": "14 hours ago",
    "image": "https://dims.apnews.com/dims4/default/295c329/2147483647/strip/true/crop/675x450+12+0/resize/980x653!/quality/90/?url=https%3A%2F%2Fassets.apnews.com%2F90%2F29%2F4e3c1cc7446089a9101a7bdff4c8%2Fdefaultshareimage-copy.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785059701271-1",
    "slug": "during-a-business-trip-to-china-park-siwoo-was-harassed-and",
    "title": "During a business trip to China, Park Siwoo was harassed and ...",
    "summary": "Kim Soo hyun Accused of dating a minor Jung Woo sung Cheating allegations (three-timing multiple women) Park Yoo chun Illegal drug use and tax evasion.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbM6lCQtDKE/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785059703484-2",
    "slug": "3-quick-mokshiri-updates-worth-your-scroll-1-one-of-asias-most",
    "title": "3 quick Mokshiri updates worth your scroll: 1. one of Asia's most ...",
    "summary": "3 quick Mokshiri updates worth your scroll: 1. one of Asia's most iconic and beloved actors, re-emerged 2. few figures manage to balance public fascination ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbHu04lALMP/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785059705183-3",
    "slug": "when-k-dramas-decide-to-dominate-every-genre-at-once-fans",
    "title": "When K-dramas decide to dominate every genre at once, fans ...",
    "summary": "ky in Love (2026) A supernatural romantic comedy. Release Date: July 17, 2026 on Netflix. Release Date: July 4, 2026 on KBS2 and Disney+. The Apartment Job. ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbIcYLEvFAe/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1785059708251-4",
    "slug": "k-pop",
    "title": "K-pop",
    "summary": "Updates on K-pop artists, new releases, fan culture and trends. Katseye teams up with Ed Sheeran, Demi Moore for new single 'Animal' Cheorwon in Gangwon ...",
    "category": "trending",
    "author": "Hana Cho",
    "source": "koreaherald.com",
    "sourceUrl": "https://www.koreaherald.com/Kpop",
    "date": "3 hours ago",
    "image": "https://static.heraldcorp.com/wbazic/kh/www/image/sns.png",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785059713392-5",
    "slug": "hudson-williams-in-seoul-today-hudsonwilliams-hudson",
    "title": "Hudson Williams in Seoul today. #hudsonwilliams | hudson ...",
    "summary": "Hudson Williams and Lola Tung, stole the spotlight with their dancing skills. Hudson and Lola, known for their remarkable performances on-screen, were spotted ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@hudsonwilliamshq/video/7666086802029038870",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1785059713827-6",
    "slug": "eun-woo-canta-arirang-y-yo-este-es-el-contenido-que",
    "title": "Eun Woo canta Arirang y yo: este es el contenido que ...",
    "summary": "Cha Eun-Woo Engagement Rumors: What's the Truth? Discover the truth behind the Cha Eun-Woo engagement rumors. Dive into reality vs. speculation in K-drama ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@dayichingu/video/7665774324934020373",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784972514765-1",
    "slug": "actor-ryoki-miyama-is-facing-renewed-controversy-after",
    "title": "Actor Ryoki Miyama is facing renewed controversy after ...",
    "summary": "Actor Ryoki Miyama is facing renewed controversy after reports alleged he added unscripted kiss scenes with co-star Maria Kano during the Japanese stage...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100085069734767/posts/actor-ryoki-miyama-is-facing-renewed-controversy-after-reports-alleged-he-added-/1002894602556188/",
    "date": "2026-07-25",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784972516656-2",
    "slug": "korean-celebrity-news",
    "title": "Korean Celebrity News",
    "summary": "Stay updated on the latest Korean celebrity news, including Cha Eun-Woo's engagement rumors and Kim Soo Hyun's fan concerns. BLACKPINK's Lisa has sparked ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/korean-celebrity-news",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784972518396-3",
    "slug": "in-a-letter-published-by-a-south-korean-newspaper-chey",
    "title": "In a letter published by a South Korean newspaper, Chey ...",
    "summary": "Actress Kim Min Hee (42) Is Pregnant From Her Extramarital Affair With Director Hong Sang Soo (64) According to media outlet 'Dispatch' on January 17 KST, ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/NYPost/posts/in-a-letter-published-by-a-south-korean-newspaper-chey-revealed-he-had-fallen-in/1490971829561475/",
    "date": "2026-07-25",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784972520536-4",
    "slug": "oh-yeon-seo",
    "title": "Oh Yeon Seo",
    "summary": "Gu Hye -sun insisted that Ahn Jae -hyun is doing affairs with the other actress of the drama. The drama starring Ahn Jae -hyun is 'Human Humans' because the ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "en.namu.wiki",
    "sourceUrl": "https://en.namu.wiki/w/%EC%98%A4%EC%97%B0%EC%84%9C",
    "date": "7 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784972520618-5",
    "slug": "netflixs-spooky-in-love-debuts-at-no-2-globally-becomes",
    "title": "Netflix's 'Spooky in Love' debuts at No. 2 globally, becomes ...",
    "summary": "Upcoming k-dramas on Netflix in 2026 Ena Khan \"Can This Love Be Translated\" 💫\"Boyfriend On Demand\" 💫\"East Palace\" 💫\"The WonderFools\" As confirmed in Netflix's ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/allkpop/posts/netflixs-spooky-in-love-debuts-at-no-2-globally-becomes-one-of-summers-biggest-k/1458138689685693/",
    "date": "2026-07-25",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784972520773-6",
    "slug": "your-next-k-drama-obsession-might-already-be-waiting-on",
    "title": "Your next K-drama obsession might already be waiting on ...",
    "summary": "Love in Sync – Releases 4 July 2026 on Disney+ The Husband – Releases 4 July 2026 on Disney+ / Hulu The Apartment Job – Releases 11 July 2026 on JTBC",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DbNR_q5IIBn/",
    "date": "2026-07-25",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784887936888-1",
    "slug": "trisha-paytas-tiktok-star-and-big-brother-alum",
    "title": "Trisha Paytas: TikTok Star & Big Brother Alum",
    "summary": "Trisha has opened up about the tumultuous relationship between actor Vijay and his wife Sangeetha, revealing that a divorce is currently underway.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@trishlikefish88/video/7664796442741050637",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784887939102-2",
    "slug": "august-2026-watch-the-trailers-new-k-dramas",
    "title": "AUGUST 2026 🫰Watch the Trailers!❤️ NEW K-DRAMAS",
    "summary": "new releases for K-drama fans! 8 Upcoming Kdramas | AUGUST 2026 … | NETFLIX, DISNEY+ & MORE. ADDICTIVE K-Dramas on Disney+ RIGHT NOW! (2026)",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=qlNOZGgQQME",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784887941099-3",
    "slug": "cant-talk-rn-im-busy-watching-these-k-dramas",
    "title": "Can't talk rn, I'm busy watching these K-dramas",
    "summary": "The East Palace drops July 17 on Netflix. A Shop for Killers 2 on July 22on Disney+. Overdo on iQIYI later this month. But honestly July has more. Spooky in ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbIcCChD2_P/",
    "date": "19 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784887943219-4",
    "slug": "new-k-drama-alert-disney-confirmed-it-will",
    "title": "NEW K-DRAMA ALERT 🫶🏻 Disney+ confirmed it will ...",
    "summary": "Public Upcoming K-dramas for release on Disney+ in 2025. It was released on Disney+ from November 6 to 27, 2024, with 8 episodes. Premiere on November 06.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/philstarnews/posts/new-k-drama-alert-disney-confirmed-it-will-distribute-the-upcoming-action-crime-/1510274687809946/",
    "date": "2026-07-24",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784887945934-5",
    "slug": "d-day-a-shop-for-klllers-season-2-22-july-2026-netflix",
    "title": "D-Day!! A Shop For K¡lllers Season 2 • 22 July 2026 | Netflix",
    "summary": "Season 2 • 22 July 2026 | Netflix. Season 2 is set to premiere in 2026 on Disney+, Filming is scheduled to begin in April 2025.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kakimuveeasian/posts/d-day-a-shop-for-klllers-season-2-22-july-2026-netflix-8-episodes-action-thrille/2004342947162018/",
    "date": "2026-07-24",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784887946195-6",
    "slug": "d-day-a-shop-for-klllers-season-2-22-july-2026-disney",
    "title": "D-Day!! A Shop For K¡lllers Season 2 • 22 July 2026 | Disney+",
    "summary": "Spooky In Love launches on Netflix 18 July 2026. This Korean drama blends romantic comedy and horror across 12 episodes, releasing new episodes on Saturdays ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@kakimuveeasian/video/7665236310923201812",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784801752956-1",
    "slug": "korean-american-actress-kaylee-hottle-dies-at-18",
    "title": "Korean-American Actress Kaylee Hottle Dies At 18",
    "summary": "In May 2022, she was involved in a high-profile drunk driving incident in Seoul, which caused significant property damage and led to legal repercussions.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/korean-american-actress-kaylee-hottle-dies-at-18/1081721267848960/",
    "date": "2026-07-23",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784801755057-2",
    "slug": "rip-south-korean-actress-on-in-hye-the-dark-side-of",
    "title": "Rip 😢💔 South Korean Actress On In-Hye The Dark Side of ...",
    "summary": "After the scandal with actress Kim Sae-ron, now Kim Soo Hyun's Instagram has been flooded with criticism and hate comments following recent allegations.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/salim.ma.90/posts/rip-south-korean-actress-on-in-hye-the-dark-side-of-trolling-heart-breaking-stor/28121759287410558/",
    "date": "2026-07-23",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784801756955-3",
    "slug": "kim-soo-hyun-has-returned-to-the-limelight-by-endorsing",
    "title": "Kim Soo-hyun has returned to the limelight by endorsing ...",
    "summary": "Kim Soo Hyun has made his first public appearance since the controversy surrounding the late Kim Sae-ron case. controversy surrounding false allegations linked ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/Da4vNf5xCy-/",
    "date": "2026-07-23",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784801758919-4",
    "slug": "lee-jong-hyun",
    "title": "Lee Jong-hyun",
    "summary": "Lee Jong-hyun (Korean: 이종현 ; born May 15, 1990), also known by his mononym Jonghyun, is a South Korean musician, singer-songwriter and actor.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lee_Jong-hyun",
    "date": "6 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Lee_Jong-hyun_at_MOKO%2C_Mong_Kok%2C_HK_%283%29.jpg/960px-Lee_Jong-hyun_at_MOKO%2C_Mong_Kok%2C_HK_%283%29.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784801761955-5",
    "slug": "korean-actors-that-is-dating-a-black-woman",
    "title": "Korean Actors That Is Dating A Black Woman",
    "summary": "Discover videos related to Korean Actors That Is Dating A Black Woman on TikTok. SOUTH KOREAN CELEBRITY ACCUSED OF DISCRIMINATION AGAINST BLACK INFLUENCER # ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/korean-actors-that-is-dating-a-black-woman",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784801762455-6",
    "slug": "jung-somin-has-been-nominated-for-the-53rd-korea",
    "title": "Jung Somin has been nominated for the 53rd 'Korea ...",
    "summary": "Jung Somin has been nominated for the 53rd 'Korea … was recently impacted by a severe, fabricated defamation scandal involving the late actress Kim Sae-ron.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbEjs_5SsOC/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784715689074-1",
    "slug": "task-force-firewall-july-15-yung-kabit-nahuli-na-pero",
    "title": "Task Force Firewall July 15: Yung kabit nahuli na pero ...",
    "summary": "The short scene features Kylie Padilla and Luis Hontiveros and mixes humor with on-set banter. Kapuso stars Kylie Padilla, Bianca Umali, and Ysabel Ortega",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@johnvicdeguzman/video/7662767463490129170",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784715691518-2",
    "slug": "top-5-newly-upcoming-dramas-in-hindi",
    "title": "Top 5 Newly Upcoming Drama's In Hindi",
    "summary": "Radio Romance, which is a Korean drama and is coming on July 27th. 'Love in Sync' is coming; You can watch it on Disney+ Hotstar, 'The East Palace' is coming;",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbBKj97hdAz/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784715693840-3",
    "slug": "new-k-drama-releases-of-the-week-july-20-26",
    "title": "New K-drama releases of the week (July 20-26)",
    "summary": "A Shop for Killers Season 2, Agent Kim Reactivated, Dream to You & The Husband are new K-drama releases of the week (July 20-26, 2026) on OTT to look ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "gqindia.com",
    "sourceUrl": "https://www.gqindia.com/content/new-k-drama-releases-of-the-week-july-20-26-13-new-korean-dramas-streaming-on-netflix-and-other-ott-platforms",
    "date": "24 hours ago",
    "image": "https://assets.gqindia.com/photos/6a5db788472e251ad364c485/16:9/w_1280,c_limit/New-K-drama-releases-of-the-week-July-20-26-2026.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784715696855-4",
    "slug": "what-korean-show-to-watch-on-disney-plus",
    "title": "What Korean show to watch on Disney Plus?",
    "summary": "“Made in Korea”! “Made in Korea” is set to premiere on Disney+ in the second half of 2025. “The Impossible Heir” is now confirmed to release on February 28!🩶. ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/WhatsOnDisneyPlus/posts/2433419183808144/",
    "date": "2026-07-22",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784715697123-5",
    "slug": "most-anticipated-korean-dramas-of-2026-10",
    "title": "Most Anticipated Korean Dramas of 2026📽️🔥 10 ...",
    "summary": "A Bona Fide Killer Premiere Date: July 31, 2026. The Husband Premiere Date: July 4, 2026 (KBS2, Disney+) Genre: Thriller, Drama The East Palace Premiere Date: ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DbDfnxdmtuv/",
    "date": "2026-07-22",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784715697462-6",
    "slug": "2026-korean-drama-netflix",
    "title": "2026 Korean Drama Netflix",
    "summary": "Upcoming K-Drama Series to Watch in 2026. Discover exciting new K-dramas for 2026 on Netflix, including 'The East Palace' and 'Perfect Job'. Stay updated on the ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/2026-korean-drama-netflix",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784629303395-1",
    "slug": "baesuzy-is-a-south-korean-actress-singer",
    "title": "#BaeSuzy (배수지) is a South Korean actress, singer ...",
    "summary": "BaeSuzy (배수지) is a South Korean actress, singer, and former member of the K-pop group Miss A. Born on October 10, 1994, in Gwangju, South Korea, she...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/xiao.jun.771804/posts/baesuzy-%EB%B0%B0%EC%88%98%EC%A7%80-is-a-south-korean-actress-singer-and-former-member-of-the-k-pop-grou/1032705102686324/",
    "date": "2026-07-21",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784629305087-2",
    "slug": "if-anyone-still-supports-this-please-block-me-as-if-returning-to",
    "title": "If anyone still supports this, please block me As if returning to ...",
    "summary": "Major Scandal Involving Seo Yea Ji and Kim Soo Hyun Revealed. Seo Yea Ji's contract termination and Kim Sae Ron's incident.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@kdramasemy/video/7663436236283055381",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784629307396-3",
    "slug": "son-ye-jin",
    "title": "Son Ye-jin",
    "summary": "Son Eon-jin better known by her stage name, Son Ye-jin (손예진 ), is a South Korean actress who rose to fame in 2003 in The Classic and Summer Scent, ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Son_Ye-jin",
    "date": "3 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Son_Ye-jin_in_May_2026.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784629309323-4",
    "slug": "upcoming-k-dramas-set-to-release-in-second-half-of-2026",
    "title": "Upcoming K-dramas set to release in second half of 2026",
    "summary": "Some of the major Disney+ K-dramas releasing in the second half of 2026 include 'Love in Sync', 'The Husband' and 'A Shop for Killers' season 2.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "lifestyleasia.com",
    "sourceUrl": "https://www.lifestyleasia.com/kl/entertainment/streaming/upcoming-k-dramas-to-watch-in-second-half-of-2026/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784629309570-5",
    "slug": "netflixs-most-watched-k-dramas-of-2026",
    "title": "Netflix's most-watched K-dramas of 2026",
    "summary": "Netflix Korea 2026 Drama Lineup 1.Can This Love Be Translated ( released) 2.Boyfriend on Demand (March 02) 3.Take Charge of My Heart 4.Our Sticky Love ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/343987915176123/posts/1029676023273972/",
    "date": "2026-07-21",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784629309697-6",
    "slug": "my-top-10-feel-good-kdramas-as-of-july-2026-what-about",
    "title": "My top 10 Feel Good Kdramas as of July 2026 - what about ...",
    "summary": "My favorite feel good K-dramas as of July 2026. Perfume, The Legend of Kitchen Soldier, You're All Surrounded, My Sweet Mobster, Because This Is My First ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DbAmgoHI4q5/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784544434522-1",
    "slug": "showlo-has-recently-addressed-allegations-that-he-was",
    "title": "#ShowLo has recently addressed allegations that he was ...",
    "summary": "Kim Soo-hyun, Reports allege a past connection between him and the late actress Kim Sae-ron, sparking intense scrutiny.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/TheHiveAsia/posts/showlo-has-recently-addressed-allegations-that-he-was-one-of-the-reasons-why-the/1357493246578308/",
    "date": "2026-07-20",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784544436064-2",
    "slug": "kim-soo-hyun-returns-after-1-year-and-4-months-first-public",
    "title": "Kim Soo-hyun Returns After 1 Year & 4 Months! First Public ...",
    "summary": "Kim Soo-hyun has officially returned to public activities on July 14, after approximately 1 year and 4 months since the controversy that put his career on hold.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=57mSvnCPvYk",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784544437934-3",
    "slug": "kim-soo-hyun-returns-to-limelight-to-front-philippines",
    "title": "Kim Soo-hyun returns to limelight to front Philippines ...",
    "summary": "South Korean actor Kim Soo-hyun has returned to the limelight.This comes after his year-long controversy involving the late actress Kim Sae-ron, ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "asiaone.com",
    "sourceUrl": "https://www.asiaone.com/entertainment/kim-soo-hyun-returns-bench-endorsement",
    "date": "5 days ago",
    "image": "https://media.asiaone.com/sites/default/files/styles/article_top_image/public/original_images/Jul2026/IMG_5965.jpeg?itok=908-qXa4",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784544440783-4",
    "slug": "lee-si-young-is-no-stranger-to-perseverance-discipline-and",
    "title": "Lee Si Young is no stranger to perseverance, discipline, and ...",
    "summary": "Actress Hwang Hyo-eun's recent candid revelation about her financial struggles while running a clothing store, and her renewed commitment to acting, offers a ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dax2JizAE5k/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784544442842-5",
    "slug": "south-korean-singer-actress-iu-has-petitioned-a-us-federal",
    "title": "South Korean singer-actress IU has petitioned a US federal ...",
    "summary": "Kim Soo Hyun filed a defamation lawsuit against YouTuber Kim Se-ui and the family of late actress Kim Sae-ron, it wasn't just about clearing his name.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/theonlinecitizen/posts/south-korean-singer-actress-iu-has-petitioned-a-us-federal-court-to-compel-meta-/1485425523620464/",
    "date": "2026-07-20",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784544442962-6",
    "slug": "arirang-news",
    "title": "Arirang News",
    "summary": "Arirang NEWS delivers the latest news on National/Politics, North Korea, Economy, IT/Science, Foreign Policy, World, Life/Culture of the Korea.",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/arirangnews",
    "date": "2026-07-20",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784454482850-1",
    "slug": "for-legal-reasons-all-opinions-are-my-own-and-everything",
    "title": "For legal reasons all opinions are my own and everything ...",
    "summary": "recent audio scandal involving actress Kim Sae Ron and actor Kim Soo Hyun. land Korean Actors With The Biggest Scandals Kim Soo hyun Accused of dating a minor ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Da6u2tgttm9/",
    "date": "2026-07-19",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784454484811-2",
    "slug": "in-the-dynamic-world-of-south-korean-entertainment",
    "title": "In the dynamic world of South Korean entertainment ...",
    "summary": "THE TRUE COST OF A SCANDAL: KIM SE UI EARNED OVER $400,000 FROM RUINING THE PERFECT IMAGE OF SOUTH KOREA'S MOST PRISTINE ACTOR, KIM SOO HYUN Dearest Gentle ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DazWNCLgB_f/",
    "date": "2026-07-19",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784454486787-3",
    "slug": "chinese-actors-in-korean-actors-together",
    "title": "Chinese Actors in Korean Actors Together",
    "summary": "Discover the stunning similarities between Chinese actress Zhou Ye and Korean actress Lee Hyeri in this trending edit!",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/chinese-actors-in-korean-actors-together?lang",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784454489128-4",
    "slug": "gossip-girl",
    "title": "Gossip Girl",
    "summary": "Gossip Girl is an American teen drama television series created and developed by Josh Schwartz and Stephanie Savage and based on the series of novels of the ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Gossip_Girl",
    "date": "4 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Gossip_girl_titlecard.svg/1280px-Gossip_girl_titlecard.svg.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784454489617-5",
    "slug": "come-back-korean-drama-kim-soo-hyun-now",
    "title": "Come back 🥶Korean drama 🇰🇷 Kim Soo Hyun Now ...",
    "summary": "Interest intensified after the arrest and indictment of Garosero Research Institute head Kim Se Ui, who had made claims involving Kim Soo Hyun and the late Kim ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61589975070272/posts/come-back-korean-drama-kim-soo-hyun-now-reviewing-40-scripts-after-return-kim-so/122109787713332502/",
    "date": "2026-07-19",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784454491323-6",
    "slug": "2026-korean-drama-in-netflix",
    "title": "2026 Korean Drama in Netflix",
    "summary": "2026 is an upcoming South Korean action-drama series, releasing June 5, 2026 exclusively on Netflix. It's adapted from the popular webtoon Get Schooled.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/2026-korean-drama-in-netflix",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784366372483-1",
    "slug": "im-disgusted-by-the-double-standards-in-the-south-korean",
    "title": "I'm disgusted by the double standards in the South Korean ...",
    "summary": "Actor Kim Soo-hyun faced a major controversy over false allegations claiming he had a relationship with the late actress Kim Sae-ron during her minor years.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1uxvz4n/im_disgusted_by_the_double_standards_in_the_south/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784366374008-2",
    "slug": "2026-cheating-scandals-which-celebrity-couples-survived",
    "title": "2026 Cheating Scandals: Which Celebrity Couples Survived ...",
    "summary": "Korean actor Kim Soo Hyun. Kim Soo Hyun Deepfake Scandal: Exposing the Truth Behind the Viral AI Defamation",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "cristinaiglesias.com",
    "sourceUrl": "https://cristinaiglesias.com/blog/2026-cheating-scandals-which-celebrity-couples-survived-vs-who-split-for-good/",
    "date": "20 hours ago",
    "image": "https://www.kevinvanpaassen.ca/wp-content/uploads/2026/07/cover-celebrity-couples-who-survived-cheating-scandals-vs-who-split-in-2026-fowt.webp",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784366377669-3",
    "slug": "latest-showbiz-news-and-updates",
    "title": "Latest Showbiz News & Updates",
    "summary": "Get the latest showbiz news, updates on celebrities, movies, music, and more at ABS-CBN. Your ultimate source for all things entertainment.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "abs-cbn.com",
    "sourceUrl": "https://www.abs-cbn.com/entertainment/showbiz",
    "date": "16 hours ago",
    "image": "https://od2-image-api.abs-cbn.com/prod/od2-ogimage.png?w=1200&amp;h=800",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784366382045-4",
    "slug": "south-korea-bbc-news",
    "title": "South Korea - BBC News",
    "summary": "All the latest content about South Korea from the BBC. Kim Jong Un was meant to be their only idol. K-pop has cut through in the stifling dictatorship.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "bbc.com",
    "sourceUrl": "https://www.bbc.com/news/topics/cnx753jej1xt",
    "date": "8 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784366384714-5",
    "slug": "and-please-stop-asking-why-were-still-supporting-him-he-has",
    "title": "and please stop asking why we're still supporting him. he has ...",
    "summary": "In a recent press conference, South Korean actor Kim Soo-hyun addressed serious allegations regarding his past relationship with the late actress Kim Sae-ron, ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@kdramabear_/video/7662581201022029077",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784366386335-6",
    "slug": "netflix-has-revealed-its-engagement-report-for-the-first-half",
    "title": "Netflix has revealed its Engagement Report for the first half ...",
    "summary": "Netflix has revealed its Engagement Report for the first half of 2026, highlighting the most-watched Korean dramas on the platform worldwide. 💫\"Boyfriend On ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KimYooJungUpdates/posts/netflix-has-revealed-its-engagement-report-for-the-first-half-of-2026-highlighti/122143863873065087/",
    "date": "2026-07-18",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784281956817-1",
    "slug": "before-ane-and-ulian-there-was-and",
    "title": "Before 𝐉𝐚𝐧𝐞 𝐚𝐧𝐝 𝐉𝐮𝐥𝐢𝐚𝐧, there was 𝐌𝐘𝐋𝐄𝐍𝐄 𝐚𝐧𝐝 𝐌 ...",
    "summary": "Finding Her Edge (2026) is a new romantic sports drama series inspired by Jennifer Iacopelli's novel, premiering on Netflix on January 22, 2026.",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@kimsmolina22/video/7663101334597438738",
    "date": "21 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784281958873-2",
    "slug": "murder-club-liars-table-main-trailer-disney-singapore",
    "title": "Murder Club: Liar's Table | Main Trailer | Disney+ Singapore",
    "summary": "A deadly game. A room full of secrets. Zero people you should trust. Stream #MurderClubLiarsTable 29 July on #DisneyPlusSG.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=QvDMvW4cFuY",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784281961351-3",
    "slug": "video-starz-reveals-highly-anticipated-first-look-at-young",
    "title": "Video: Starz Reveals Highly Anticipated First Look at Young ...",
    "summary": "- July 16, 2026 - STARZ released today an early teaser and first-look images for its upcoming new series \"Power: Origins,\" starring Spence Moore as \"Ghost,\" ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "thefutoncritic.com",
    "sourceUrl": "http://www.thefutoncritic.com/video/2026/07/16/video-starz-reveals-highly-anticipated-first-look-at-young-ghost-and-tommy-in-power-origins-374514/20260716starz01/",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784281964185-4",
    "slug": "a-shop-for-killers-season-2-official-trailer-2026",
    "title": "A Shop For Killers Season 2 - Official Trailer (2026)",
    "summary": "Watch the official trailer for A Shop For Killers! Streaming on Hulu July 22, 2026. Adapted from the novel \"Sarinjaui Syopingmol\" by Kang Ji Young.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=0Wgjbov4DPw",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784281966786-5",
    "slug": "her-smile-her-elegance-how-awesome-is-it-that-we",
    "title": "Her smile!! Her elegance!!! ❤️ How awesome is it that we ...",
    "summary": "Netflix makes a documentary about that one problematic kpop idol. Photo by Disney+ Philippines on June 20, 2026. Catch #MadeInKorea, only on #DisneyPlusPH.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Da0SnG5vxVd/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784281968745-6",
    "slug": "this-is-where-the-k-drama-king-the-land-was-filmed",
    "title": "This is where the k-drama King The Land was filmed ...",
    "summary": "King The Land was filmed Hotel Parnas. K-drama 2026 no Disney+ … estreia prevista para 2026 no Disney+,",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@mafe_mgc98/video/7662863612330937608",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784196292088-1",
    "slug": "queenoftears-actor-kim-soo-hyun-receives-a-shocking",
    "title": "#QueenOfTears actor Kim Soo Hyun Receives A Shocking ...",
    "summary": "#QueenOfTears actor Kim Soo Hyun Receives A Shocking Number Of Offers For His Return Actor Kim Soo Hyun has finally resumed activities following his scandal ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/yeppeungudeul/posts/queenoftears-actor-kim-soo-hyun-receives-a-shocking-number-of-offers-for-his-ret/1608754990855353/",
    "date": "2026-07-16",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784196294391-2",
    "slug": "in-the-ever-evolving-landscape-of-korean-entertainment",
    "title": "In the ever-evolving landscape of Korean entertainment ...",
    "summary": "Kim Soo Hyun in a scandal involving the late actress Kim Sae Ron. recent audio scandal involving actress Kim Sae Ron and actor Kim Soo Hyun.",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DauoEUWACoV/",
    "date": "2026-07-16",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784196296756-3",
    "slug": "kim-soo-hyun-is-all-smiles-with-bench-founder-ben-chan",
    "title": "Kim Soo-hyun is all smiles with Bench founder Ben Chan ...",
    "summary": "On Monday, actor Kim Soo-hyun firmly refuted claims from a YouTube channel that he was in a long-term relationship with the late actress Kim Sae-ron.",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/abscbnNEWS/posts/kim-soo-hyun-is-all-smiles-with-bench-founder-ben-chan-who-shared-photos-with-th/1593144966194087/",
    "date": "2026-07-16",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784196298885-4",
    "slug": "in-the-bustling-world-of-korean-entertainment-stars-often",
    "title": "In the bustling world of Korean entertainment, stars often ...",
    "summary": "damaging allegations implicating Kim Soo Hyun in a scandal involving the late actress Kim Sae Ron.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DanVIypAGmM/",
    "date": "2026-07-16",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784196300901-5",
    "slug": "he-almost-exposed-their-relationship-kdramas",
    "title": "He almost exposed their relationship #kdramas ...",
    "summary": "Kim Ji Won's dating rumors with Yoo Yeon Seok have resurfaced, shaking fans of the \"Queen of Tears\" duo. with Kim Soo Hyun. Joon has unexpectedly been dragged ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramafanatis/posts/he-almost-exposed-their-relationship-kdramas-koreandrama-parkseojoon-kimjiwon/986360914405441/",
    "date": "2026-07-16",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784196301246-6",
    "slug": "a-koalas-playground-ill-talk-about-dramas-if-i-want-to",
    "title": "A Koala's Playground - I'll talk about dramas if I want to",
    "summary": "I'll talk about dramas if I want to · K-actor Kim Soo Hyun Officially Resumes Entertainment Activities with Philippines Clothing Brand Bench · K-actor Yoo Ah In ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "koalasplayground.com",
    "sourceUrl": "https://koalasplayground.com/",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784109470730-1",
    "slug": "tiktok-live-is-becoming-the-latest-stage-for-korean",
    "title": "TikTok Live is becoming the latest stage for Korean ...",
    "summary": "TikTok Live is becoming the latest stage for Korean celebrities. Stars like Yulhee, Lee Dong-gun, Han Chae-young, and Sung Hoon are using the platform to...",
    "category": "trending",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KoreadailyUS/posts/tiktok-live-is-becoming-the-latest-stage-for-korean-celebrities-stars-like-yulhe/1354864960069222/",
    "date": "2026-07-15",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784109472752-2",
    "slug": "what-happened-to-kelly-kim",
    "title": "What Happened to Kelly Kim?",
    "summary": "But lately people have noticed a dramatic change in her appearance. Many say she's looking much thinner and more fragile than before. Comments like in K-pop? ...",
    "category": "trending",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaytnxuyO_r/",
    "date": "2026-07-15",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784109474530-3",
    "slug": "the-entire-fandom-woke-up-to-news-nobody-was-ready-for",
    "title": "The entire fandom woke up to news nobody was ready for ...",
    "summary": "[Korean celebrity breakup, IU and Lee Jong Suk, IU breakup news, Lee Jong Suk latest news, K-drama news, Korean entertainment, K-celeb updates, K-drama fans]",
    "category": "trending",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DanccOBpNLm/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784109476529-4",
    "slug": "k-pop-star-iu-and-actor-lee-jong-suk-have-reportedly",
    "title": "K-pop star IU and actor Lee Jong Suk have reportedly ...",
    "summary": "IU and actor Lee Jong Suk have reportedly ended their relationship after about four years together. The couple confirmed their relationship in 2022 and had ...",
    "category": "trending",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DamuGO5ITj9/",
    "date": "2026-07-15",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784109478212-5",
    "slug": "for-legal-reasons-all-opinions-are-my-own-and-everything-is",
    "title": "For legal reasons all opinions are my own and everything is ...",
    "summary": "K-content fans, listen up! A brand new celeb couple with an 18-year age gap has just been revealed! It's actress Yoon Gai and musician Chang Kiha! They first ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dawms2wtgA6/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784109478963-6",
    "slug": "iu-and-lee-jong-suk-confirm-breakup-after-4-years",
    "title": "IU and Lee Jong Suk confirm breakup after 4 years",
    "summary": "IU and actor Lee Jong Suk. Suspicions that the couple secretly broke up after a gathering with friends.",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/gmanews/posts/iu-and-lee-jong-suk-confirm-breakup-after-4-years-gma-news-feedsinger-actress-iu/1598520228986295/",
    "date": "2026-07-15",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784022829934-1",
    "slug": "s-korean-ex-child-actors-speak-out-on-corruption-low-pay",
    "title": "S. Korean ex-child actors speak out on corruption, low pay ...",
    "summary": "Korean ex-child actors speak out on corruption, low pay and violence. Public Korea Erupts Over Actors' Sky-High Salaries. Kim Soo -hyun's with a minor.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/nstonline/posts/showbiz-s-korean-ex-child-actors-speak-out-on-corruption-low-pay-and-violence/1483341207160780/",
    "date": "2026-07-14",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784022832148-2",
    "slug": "rkdrama",
    "title": "r/KDRAMA",
    "summary": "r/KDRAMA: Welcome! This is a place for discussions about your favorite Korean dramas (current and past), drama reviews, official soundtracks, news…",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/KDRAMA/",
    "date": "2026-07-14",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784022834025-3",
    "slug": "article-live-1784022834025-3",
    "title": "مسلسل كوري مشهور يثير الجدل",
    "summary": "Kim Soo Hyun loses title as South Korea's highest-paid actor to Park Hyung Sik following underage dating controversy Kim Soo Hyun has reportedly lost his ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/932067523859113/posts/2849354828797030/",
    "date": "2026-07-14",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1784022835872-4",
    "slug": "kim-woo-bin",
    "title": "Kim Woo-bin",
    "summary": "Kim Woo-bin (김우빈), is a South Korean actor and model. He began his career as a runway model and made his acting debut in the television drama White ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kim_Woo-bin",
    "date": "6 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Kim_Woo-bin_in_March_2024.jpg/960px-Kim_Woo-bin_in_March_2024.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784022838272-5",
    "slug": "meet-kang-hanna-the-ultra-rich-better-late-than-single",
    "title": "Meet Kang Hanna, the ultra-rich Better Late Than Single ...",
    "summary": "Kang Hanna is a big-name Korean actress ... For all the latest reality TV cast member news, scandals, gossip and updates – like Reality Shrine on Facebook.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "thetab.com",
    "sourceUrl": "https://thetab.com/realityshrine/2026/07/07/meet-kang-hanna-ultra-rich-panelist-on-better-late-than-single-who-built-wealth-on-her-own/",
    "date": "7 days ago",
    "image": "https://cdn.realitytvshrine.com/uploads/2026/07/Ored-Featured-Reality-Shrine-34.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1784022838762-6",
    "slug": "news",
    "title": "News",
    "summary": "Korea posts record-high current account surplus in May on strong chip exports. 2026-07-08 17:00:00 KST. 02:16 · Inside Korean chip mega-cluster construction site ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "m.arirang.com",
    "sourceUrl": "https://m.arirang.com/news",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783961836276-1",
    "slug": "disney-bets-on-a-shop-for-killers-sequel-to-break-netflix",
    "title": "Disney+ bets on 'A Shop for Killers' sequel to break Netflix ...",
    "summary": "The Disney+ original series \"A Shop for Killers\" returns for a second season on July 22, two-and-a-half years after its debut. The platform expects...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "koreatimes.co.kr",
    "sourceUrl": "https://www.koreatimes.co.kr/entertainment/shows-dramas/20260713/disney-bets-on-a-shop-for-killers-sequel-to-break-netflix-winning-streak",
    "date": "12 hours ago",
    "image": "https://newsimg.koreatimes.co.kr/2026/07/13/5bee5d69-8848-44e0-b9d4-440ca3790e42.png",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783961839444-2",
    "slug": "the-first-half-of-2026-has-been-a-strong-one-for-k-dramas",
    "title": "The first half of 2026 has been a strong one for K-dramas. ...",
    "summary": "Upcoming Korean Dramas In July 2026. Which drama are you anticipating the most? Love In Sync - 04/07 (Disney+) Goblin 10th Anniversary - 04/ ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/Das4YKmDZRw/",
    "date": "2026-07-13",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783961841848-3",
    "slug": "ji-chang-wook-em-2026-tres-lancamentos-imperdiveis-o",
    "title": "Ji Chang-wook em 2026: Três Lançamentos Imperdíveis O ...",
    "summary": "The Scandal (Netflix) – Romance Proibido na Era Joseon · Estreia: 3º trimestre de 2026. · O que esperar: Um sageuk (drama histórico) eletrizante, onde Ji ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Datpx3ARhQw/",
    "date": "9 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783961844008-4",
    "slug": "new-ott-releases-this-week-july-13-19-2026",
    "title": "New OTT releases this week (July 13-19, 2026)",
    "summary": "New OTT releases this week (July 13-19, 2026): The Hawk, Ready or Not 2, Heartstopper Forever- 6 new titles coming on Netflix, JioHotstar and more. GyeonSeong ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/WIONews/posts/new-ott-releases-this-week-july-13-19-2026-the-hawk-ready-or-not-2-heartstopper-/1392058149700022/",
    "date": "2026-07-13",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783961844274-5",
    "slug": "check-pin-comment-for-details-wtfamy-all-credit-goes",
    "title": "Check Pin Comment For DETAILS @w.t.f.amy All Credit Goes ...",
    "summary": "Upcoming Dramas of July 2026 On Netflix, Prime Video, Disney plus, ... The Husband Korean drama on July 4th on Disney+. And on July 4th itself, a Korean ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaqQKuYSplP/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783961844683-6",
    "slug": "5-estreias-de-streaming-para-ver-neste-fim-de-semana-de",
    "title": "5 estreias de streaming para ver neste fim de semana de ...",
    "summary": "Aqui vão as 5 novidades de streaming para ver neste fim de semana, seguidas de uma seleção mais ampla de filmes e séries para descobrir em julho de 2026. As 5 ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "sortiraparis.com",
    "sourceUrl": "https://www.sortiraparis.com/pt/o-que-fazer-em-paris/cinema-serie/guides/313146-5-novidades-em-streaming-para-ver-neste-fim-de-semana-de-17-a-19-de-julho-de-2026",
    "date": "6 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783856671537-1",
    "slug": "tom-key-peele-cruise",
    "title": "Tom Key Peele Cruise !",
    "summary": "JULY 9, 2026 2026 EMMY NOMINATIONS LIST EMERGENCY ROOM DRAMA 'THE PITT' LEADS THIS YEAR'S EMMY NOMINATIONS WITH 25 VOTES THE FINAL SEASON OF HACKS EARNS 24 ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaoVqochIDA/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783856673630-2",
    "slug": "the-year-is-2005-the-movie-is-zathura-a-space-adventure",
    "title": "The year is 2005. The movie is Zathura: A Space Adventure ...",
    "summary": "The year is 2005. The movie is Zathura: A Space Adventure. And the comedic performance of a lifetime is Kristen Stewart's. original sound - Netflix.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@netflix/video/7661333550146276622",
    "date": "14 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783856675507-3",
    "slug": "one-of-the-best-chemistry-in-kdrama-land-jung-haein-and-son",
    "title": "One of the best chemistry in Kdrama land Jung Haein & Son ...",
    "summary": "14K likes, 193 comments - haeiness_pk on July 8, 2026: \"One of the best chemistry in Kdrama land Jung Haein & Son Yejin in Something in the rain.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Dai137ZOn8o/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783856677489-4",
    "slug": "the-best-netflix-movies-no-one-is-watching-2026",
    "title": "The Best NETFLIX MOVIES No One is Watching! 2026",
    "summary": "15 Most Addictive TV Series of 2026 (So Far) on Netflix · 10 Most Intense ACTION MOVIES Of 2026 So Far You Can't Miss! · 10 Best Action Movies Netflix Is Hiding ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=tELxMAdmIa8",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783856679701-5",
    "slug": "andrew-yang-on-instagram-hopefully-they-never-need-to",
    "title": "Andrew Yang on Instagram: \"Hopefully they never need to ...",
    "summary": "The internet was flooded with reactions this week after @netflix released its latest breakout series, with clips, theories, and scene breakdowns quickly ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaoLP7QSw2s/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783856681875-6",
    "slug": "one-of-the-best-action-k-dramas-in-recent-years-kalau-belum",
    "title": "One of the best action K-dramas in recent years🔥 Kalau belum ...",
    "summary": "Perfect Crown adalah drama Korea romantis terbaru yang tayang perdana pada 10 April 2026 di saluran MBC dan platform streaming Disney+. • Pemeran Utama ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@allaboutmovies.id/video/7660505099860479239",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783769560019-1",
    "slug": "anita-joseph-caught-stealing-caramell-plug-photo-and-editing",
    "title": "Anita Joseph Caught Stealing Caramell Plug Photo & Editing ...",
    "summary": "Anita Joseph under fire after Caramell Plug publicly called her out for allegedly editing her out of a shared photo and inserting her own face.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=QZojnWqygN8",
    "date": "22 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783769563059-2",
    "slug": "kaya-mo-yan-glaiza-de-castro-icearago",
    "title": "Kaya mo yan, @Glaiza De Castro 🫶 | icearago",
    "summary": "Viral Scandal Video. Ramos and Sam Verzosa have officially ended their relationship, and fans are eager to know the details behind their breakup. The news has ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@whianwamos_/video/7660148150895906055",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783769565025-3",
    "slug": "the-stakes-are-higher-this-time-jeong-jinman-and-jian",
    "title": "The stakes are higher this time 💥 Jeong Jinman and Jian ...",
    "summary": "The stakes are higher this time Jeong Jinman and Jian return in #AShopForKillers Season 2, premiering 22 July on #DisneyPlusSG. · original sound - Cinemags.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@disneyplussg/video/7659630922093825293",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783769566740-4",
    "slug": "top-ten-best-series-of-2026-so-far-disney-plus-netflix",
    "title": "Top Ten Best Series of 2026 - So Far! - Disney Plus, Netflix ...",
    "summary": "Top Ten Series of 2026 today! Beyond The Trailer's best streaming shows from Hollywood! So Far! How shows rank?! Beef!",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=sTes3CYDp5g",
    "date": "21 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783769568716-5",
    "slug": "top-7-new-tv-series-to-watch-right-now-2026",
    "title": "Top 7 NEW TV SERIES To Watch Right Now 2026!",
    "summary": "Top 7 NEW TV SERIES To Watch Right Now 2026! Chapters: 00:00 - Intro 00:31 - The Terror: Devil in Silver 01:28 - I Will Find You 02:22 - Your Friends ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=1teRNgdz5yI",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783769571212-6",
    "slug": "netflix-our-sticky-love-official-teaser-premieres-august-7-r",
    "title": "Netflix 'Our Sticky Love' Official Teaser (Premieres August 7) : r ...",
    "summary": "Welcome! This is a place for discussions about your favorite Korean dramas (current and past), drama reviews, official soundtracks, news, award shows and more.",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/KDRAMA/comments/1us7l0q/netflix_our_sticky_love_official_teaser_premieres/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783701303772-1",
    "slug": "top-10-new-korean-series-of-2026-so-far",
    "title": "Top 10 New Korean Series of 2026 So Far",
    "summary": "Top 10 New Korean Series of 2026 So Far | Must-Watch on Netflix, Prime Video & HBO Max Hello and Welcome to Asian Odyssey. 2026 has already given us plenty ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=kDHFVKkl4o0",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783701306734-2",
    "slug": "namastehallyu",
    "title": "namastehallyu",
    "summary": "Kdramas which are going to release in July 2026 are: The Husband (July 4, Disney+, Eps: 12) Love In Sync (July 4, Disney+, Eps: 8) Family Register ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DanTDHTDHbw/",
    "date": "2026-07-10",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783701308510-3",
    "slug": "lee-jongsuk-and-iu-chose-to-break-up-after-almost-4-years-of",
    "title": "Lee Jongsuk and IU chose to break up after almost 4 years of ...",
    "summary": "Breaking news: IU and LeeJongsuk broke up after 4 years of being in a relationship #iu #leejongsuk #kdrama #kpop #perfectcrown · 10 hours ago. OCR.",
    "category": "trending",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DamZMv9RXz-/",
    "date": "59 minutes ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783701310343-4",
    "slug": "tamannaahbhatia-the-only-indian-face-a-150-year-old",
    "title": "#TamannaahBhatia, the only Indian face a 150-year-old ...",
    "summary": "Actress Tamannaah Bhatia made a glamorous public appearance at the Shiseido beauty event in Bangkok on July 4, 2026 (or very recently). She posed alongside K- ...",
    "category": "trending",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaWB2O0x2Ve/",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783701312141-5",
    "slug": "little-bit-less-than-a-lover-jennie-take-down-mad",
    "title": "LITTLE BIT LESS THAN A LOVER JENNIE TAKE DOWN MAD ...",
    "summary": "Jisoo is known for her clear vocals and acting skills, Jennie for her powerful rap and stage presence, Rosé for her emotional singing voice, and Lisa for her ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@ninikim_narah28/video/7660720138156641556",
    "date": "14 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783701312750-6",
    "slug": "omgggg-leejongsuk-iu-kdramalovers-koreanactors",
    "title": "OMGGGG #leejongsuk #IU #Kdramalovers #koreanactors ...",
    "summary": "Leading the pack is **IU (Lee Ji Eun)**, consistently delivering memorable roles in dramas like 'What the Stars Told Us' (11/10) and 'Scarlet Heart' (10/10), ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@dayichingu/video/7660749901592071445",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783616807099-1",
    "slug": "top-10-most-anticipated-disney-plus-k-dramas-coming-in-2026",
    "title": "Top 10 Most Anticipated Disney Plus K-Dramas Coming in 2026 ...",
    "summary": "The second half of 2026 is packed with some of the biggest Disney+ Korean dramas we've been waiting for! In this video, we're recommend the Top 10 Most ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=97_7RP41Ah0",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783616810043-2",
    "slug": "all-the-exciting-korean-dramas-dropping-on-disney-in-2026",
    "title": "All the exciting Korean dramas dropping on Disney+ in 2026",
    "summary": "All the exciting Korean dramas dropping on Disney+ in 2026 1. Made in Korea 2. A Shop for Killers (Season 2) 3. Battle of Fates 4. Perfect Crown 5. Gold Land 6 ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "herworld.com",
    "sourceUrl": "https://www.herworld.com/life/best-new-korean-tv-series-k-dramas-2026-disney-plus",
    "date": "2 days ago",
    "image": "https://cassette.sphdigital.com.sg/image/herworld/1647a6061a03dd83560e29f5796b6d8f2f3acea875e51e4f08be88aa1775ec9a",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783616814609-3",
    "slug": "all-the-korean-dramas-releasing-in-july-2026-updated-list",
    "title": "All the Korean dramas releasing in July 2026 (Updated List). + ...",
    "summary": "▪️Here are the 6 newest kdramas and series that will air in the month of July: 1. Disney+ #ShadowDetective2 - July 5th 2. ENA Channel #NotOthers - July 17th 3.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KdramasNightAndDay/posts/all-the-korean-dramas-releasing-in-july-2026-updated-list-where-to-watch-them2-n/1354037433502989/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783616816879-4",
    "slug": "the-east-palace-instagram",
    "title": "The East palace - Instagram",
    "summary": "New upcoming Korean Drama In July You cannot miss in July 2026 A Shop For Killers season 2 (July) Love in Sync (July 4) Dream to You (July 13) The Apartment ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DacT4aMjWod/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783616818861-5",
    "slug": "upcoming-k-drama-in-july-2026-instagram",
    "title": "Upcoming K-DRAMA in July 2026 - Instagram",
    "summary": "If I talk about Netflix, Nam Joo-hyuk's most awaited drama, 'The East Palace,' is releasing on July 17. After that, actress Park Gyu-young's second drama of the ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DahFHEgJC9h/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783616819157-6",
    "slug": "netflixs-upcoming-k-dramas-are-highly-anticipated-facebook",
    "title": "Netflix's upcoming K-dramas are highly anticipated - Facebook",
    "summary": "K-Dramas coming soon on Netflix. \"Can This Love Be Translated\" \"Boyfriend On Demand\" \"East Palace\" \"The WonderFools\" As confirmed ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/261711786611176/posts/1056195763829437/",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783516734068-1",
    "slug": "new-on-disney-july-2026",
    "title": "New on Disney+ | July 2026",
    "summary": "Here's a sneak peek at what's coming to Disney+ and Hulu on Disney+ for bundle subscribers in July 2026: July 1 – X-Men '97 (Season 2 | Premiere) July 2 ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=mDTmPsIE1sM",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783516736966-2",
    "slug": "questions-will-be-answered-soon-before-your-next",
    "title": "Questions will be answered soon. Before your next ...",
    "summary": "Questions will be answered soon. Before your next assignment, review the first 3 episodes of #AShopForKillersS1 on YouTube, then catch the rest on #DisneyPlusPH ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@disneyplusph/video/7659554946777369869",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783516739073-3",
    "slug": "a-shop-for-killers-season-2-main-trailer-disney-singapore",
    "title": "A Shop For Killers Season 2 | Main Trailer | Disney+ Singapore",
    "summary": "The stakes are higher this time Jeong Jinman and Jian return in #AShopForKillers Season 2, premiering 22 July on #DisneyPlusSG.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=nAi7-LpeoBE",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783516741512-4",
    "slug": "fact-gold-land-20262026-written-by-hwang-jo-yoon",
    "title": "Fact: Gold Land (2026–2026) — Written by Hwang Jo-yoon ...",
    "summary": "Informasi Gold Land (2026) : ‌Type: TV Series ‌Status: Ongoing ‌Season: 1 ‌Episode Count: 10 ‌First Air Date: April 29th, 2026 ‌Country: South Korea",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/Daa0RfAhEQc/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783516743852-5",
    "slug": "descendants-wicked-wonderland-official-trailer-available",
    "title": "Descendants: Wicked Wonderland | Official Trailer | Available ...",
    "summary": "Down the rabbit hole they go ✨ Descendants: #WickedWonderland premieres July 17 on @DisneyPlusCA.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=VmPiwIVcvqU",
    "date": "23 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783516746633-6",
    "slug": "bts-final-of-tophs-grand-entrance-avatar-the-last",
    "title": "BTS → final of Toph's grand entrance 📺 AVATAR: THE LAST ...",
    "summary": "At its core, it follows a privileged New Yorker, Piper Chapman, who is sentenced to a minimum-security women's prison due to a past crime involving drug ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@netflixgeeked/video/7657559917137530126",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783442649014-1",
    "slug": "netflixs-upcoming-k-drama-kin-and-sin-wrapped-filming",
    "title": "Netflix's upcoming K-drama KIN AND SIN wrapped filming ...",
    "summary": "Netflix's upcoming K-drama KIN AND SIN wrapped filming in June 2026. While there is no official confirmation of a release date, it has been reported that...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/whatsonnetflix/posts/netflixs-upcoming-k-drama-kin-and-sin-wrapped-filming-in-june-2026-while-there-i/1481491417325513/",
    "date": "2026-07-07",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783442651503-2",
    "slug": "upcoming-k-dramas-for-july-2026-0407-love-in-sync",
    "title": "Upcoming K-Drama's for July 2026 🥰 04/07: Love In Sync ...",
    "summary": "Upcoming K-Drama's for July 2026 04/07: Love In Sync (U+Mobile/Disney+) 04/07: The Husband (KBS2/Disney+) 06/07: Family Register (MBC/Kocowa+)",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaQ4fL_ubDq/",
    "date": "2026-07-07",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783442653820-3",
    "slug": "disney-builds-k-drama-momentum-as-netflix-deal-news",
    "title": "Disney Builds K-Drama Momentum as Netflix Deal News ...",
    "summary": "The outlet says Disney's growing investments in Korean drama have produced some of its most welcome surprises of 2026, with Perfect Crown cited as a standout.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "kentertechhub.com",
    "sourceUrl": "https://www.kentertechhub.com/disney-builds-k-drama-momentum-as-netflix-deal-news-fades/",
    "date": "לפני 6 ימים",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783442656047-4",
    "slug": "every-k-drama-coming-to-netflix-hulu-and-more-in-july",
    "title": "Every K-Drama Coming To Netflix, Hulu, And More In July ...",
    "summary": "The Husband. K-Dramas Releasing in July 2026 The Husband. Where to Stream: Disney+/Hulu (July 9) ; Love In Sync. K-Dramas Releasing in July 2026 Love in Sync.",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "screenrant.com",
    "sourceUrl": "https://screenrant.com/every-k-drama-netflix-hulu-viki-streaming-july-2026/",
    "date": "לפני יומיים (2)",
    "image": "https://static0.srcdn.com/wordpress/wp-content/uploads/2026/07/k-dramas-coming-out-july-2026.png?w=1600&amp;h=900&amp;fit=crop",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783442659824-5",
    "slug": "10-most-bingeable-k-dramas-of-2026-so-far",
    "title": "10 most bingeable K-dramas of 2026 so far",
    "summary": "From body-swap comedies to dark legal thrillers, 2026 has already delivered some of the most bingeable K-dramas in years — here are the 10 Korean series you ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "tatlerasia.com",
    "sourceUrl": "https://www.tatlerasia.com/lifestyle/entertainment/most-bingeable-k-dramas-2026",
    "date": "לפני 11 שעות",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783442660008-6",
    "slug": "10-upcoming-k-dramas-in-2026-you-cant-miss",
    "title": "10 Upcoming K-Dramas In 2026 You Can't Miss",
    "summary": "Here is our list of 10 K-dramas we're looking forward to watching in 2026. 1. Can This Love Be Translated? Director: Yoo Young-eun Where To Watch: Netflix ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/de/news/ni65641464/",
    "date": "לפני 6 ימים",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783360532930-1",
    "slug": "2026-box-office-supergirl-2nd-weekend-drop-74-james",
    "title": "2026 Box Office - Supergirl 2nd Weekend Drop 74%, James ...",
    "summary": "2026 Box Office Breakdown today! a look at Netflix, Disney Plus, Apple TV, Max, Peacock and more!",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=uQoiP1ZeUxs",
    "date": "18 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783360537143-2",
    "slug": "series-pritam-and-pedro-2026-pritam-and-pedro-is-a",
    "title": "Series: Pritam and Pedro (2026) Pritam and Pedro is a ...",
    "summary": "Releasing on 10 July on Netflix Ikka is a legal thriller that follows Sikandar Mehra, a celebrated defense lawyer who is forced to defend",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaXzCmRiYNn/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783360539619-3",
    "slug": "netflix-the-east-palace-official-trailer-premieres-july-17-r",
    "title": "Netflix 'The East Palace' Official Trailer (Premieres July 17) : r ...",
    "summary": "Netflix 'The East Palace' Official Trailer (Premieres July 17) actors and supernatural thriller premises,",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/KDRAMA/comments/1uk5yna/netflix_the_east_palace_official_trailer/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783360541370-4",
    "slug": "my-all-time-favorite-couple-thenextprince",
    "title": "my all time favorite couple💕 #TheNextPrince ...",
    "summary": "Perfect Crown (2026) is a highly anticipated Korean romantic-political drama airing from April 10, 2026, on MBC and Disney+. Starring IU and Byeon Woo-seok,",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@iqiyius/video/7658331884736269584",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783360543669-5",
    "slug": "is-that-rupunzel-and-flynn-rider-this-is-us-20162022-the",
    "title": "is that Rupunzel and Flynn Rider This Is Us (2016–2022): The ...",
    "summary": "12K likes, 68 comments - netflixnmovies on July 5, 2026: \"is that Rupunzel and Flynn Rider This Is Us (2016–2022): The lives of the Pearson family unfold ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DabNQ9Vhzam/",
    "date": "21 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783360545577-6",
    "slug": "july-releases-on-prime-video-hbo-netflix-disney-and",
    "title": "JULY Releases on Prime Video, HBO, Netflix, Disney, and ...",
    "summary": "The biggest streaming and cinema premieres of July 2026. Netflix, HBO Max, Disney Plus, Disney+ Releases in July 2026",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=N_Z9U9XVMo4",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783255786713-1",
    "slug": "best-2026-korean-dramas-so-far-with-details",
    "title": "BEST 2026 Korean Dramas So Far (With Details!)",
    "summary": "Missed some of the biggest and best Kdramas of 2026? We've got you covered! From heart-fluttering romances and thrilling crime mysteries to action-packed ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=3R0Co_genrI",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783255789302-2",
    "slug": "agent-kim-reactivated-sneak-peek-netflix-eng-sub",
    "title": "Agent Kim Reactivated | SNEAK PEEK | Netflix [ENG SUB]",
    "summary": "When an unassuming dad's daughter goes missing, he dusts off his old black-ops skills to track her down — only to attract the wrong kind of attention.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=9qomDfZD4jU",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783255791897-3",
    "slug": "7-new-series-that-will-have-you-hooked-in-july-2026",
    "title": "7 NEW Series That Will Have You Hooked in JULY 2026",
    "summary": "If you're looking for your next binge, these are the seven new and returning series arriving in July 2026 that I think have the best chance of completely ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=v51nauSwJqk",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783255794285-4",
    "slug": "when-their-hands-meet-love-gets-a-little-spooky-park-eun-bin",
    "title": "when their hands meet, love gets a little spooky. Park Eun-bin ...",
    "summary": "Park Eun-bin and Yang Se-jong's dangerous romance. occult romance series <Spooky in Love> is coming july 18, only on netflix. #오싹한연애 #SpookyInLove #kdrama ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@netflixkr/video/7657721169583295764",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783255796119-5",
    "slug": "top-tv-shows-premiering-in-july-2026-rotten-tomatoes-tv",
    "title": "Top TV Shows Premiering in July 2026 | Rotten Tomatoes TV",
    "summary": "Check out trailers for the hot new and returning TV shows coming out in July 2026! ▻ Learn more on Rotten Tomatoes: https://www.rottentoma.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=nhDhY6VT8u8",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783255798134-6",
    "slug": "notes-from-the-last-row-kdrama-guide-and-where-to-watch",
    "title": "Notes From the Last Row — Kdrama guide and where to watch",
    "summary": "This brief guide summarizes key search terms and viewing tips for Notes From the Last Row (맨끝줄소년), a Korean drama frequently tagged as ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@netflixkr/video/7656988464046476562",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783166322542-1",
    "slug": "korean-actor-scandal-news-tiktok",
    "title": "Korean Actor Scandal News | TikTok",
    "summary": "Kim Soo Hyun Faces Major Lawsuits and Disney+ Delays. Discover the shocking scandal involving Kim Soo Hyun and the impact on his drama release.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/korean-actor-scandal-news",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783166324533-2",
    "slug": "top-10-new-korean-dramas-coming-in-july-2026-with-trailers",
    "title": "Top 10 NEW Korean Dramas Coming in JULY 2026 | With Trailers!",
    "summary": "... Korean dramas has something for every K-Drama fan. These latest series are available on Netflix, Disney+, tvN, SBS, MBC, ENA, and more. Whether you're ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=R4dpZRAFJdg",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783166327004-3",
    "slug": "were-already-halfway-through-2026-how-many-dramas-have-you",
    "title": "We're already halfway through 2026. How many dramas have you ...",
    "summary": "Can This Love Be Translated? The Art of Sarah. Boyfriend on Demand. Bloodhounds 2. Girigo. The Wonder Fools. Teach You a Lesson. Notes from the Last Row.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1uiiuyo/were_already_halfway_through_2026_how_many_dramas/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783166328525-4",
    "slug": "5-new-k-dramas-in-june-2026-to-add-to-your-watch-list-inkistyle",
    "title": "5 New K-Dramas In June 2026 To Add To Your Watch List - InkiStyle",
    "summary": "Teach You a Lesson (Kim Moo-Yul) · June 5, 2026 · Netflix · All episodes released on Friday ; See You at Work Tomorrow (Seo In-Guk, Park Ji-Hyun) · June 22, 2026 ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "inkistyle.com",
    "sourceUrl": "https://inkistyle.com/new-korean-dramas-june-2026/",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783166328601-5",
    "slug": "so-glad-to-meet-you-at-central-tamanaah-bhatia",
    "title": "So glad to meet you at Central ❤️ TAMANAAH BHATIA ...",
    "summary": "Bollywood star Tamannaah Bhatia and K-pop icon Lisa recently met in Bangkok at the ULTIMUNE Studio pop-up event hosted by Shiseido at CentralWorld. #lisa # ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaVb1b8uAml/",
    "date": "1 hour ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783166331028-6",
    "slug": "mothership-on-instagram-shes-just-casually-aging",
    "title": "Mothership on Instagram: \"she's just casually aging ...",
    "summary": "Fiona Xie was a Mediacorp actress from 2001 to 2009 and became known overseas for her portrayal of Kitty Pong in \"Crazy Rich Asians\". She was recently featured ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaR6k_GP7-B/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783092927612-1",
    "slug": "10-of-the-best-new-k-dramas-to-watch-in-july-2026",
    "title": "10 of the best new K-dramas to watch in July 2026",
    "summary": "10 of the best new K-dramas to watch in July 2026, including The East Palace on Netflix · 1. Love in Sync · 2. The Husband · 3. Family Register · 4. The Apartment ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "scmp.com",
    "sourceUrl": "https://www.scmp.com/lifestyle/k-drama/k-drama/article/3358451/10-best-new-k-dramas-watch-july-2026-including-east-palace-netflix",
    "date": "4 days ago",
    "image": "https://cdn.i-scmp.com/sites/default/files/styles/og_image_scmp_generic/public/d8/images/canvas/2026/06/29/788cac4d-db65-4a7c-8a78-59709a4e7569_0b63a7c9.jpg?itok=c55rs_Bq&amp;v=1782702187",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783092930087-2",
    "slug": "disneys-k-drama-breakout-turns-up-heat-on-netflixs",
    "title": "Disney's K-Drama Breakout Turns Up Heat on Netflix's ...",
    "summary": "The Hollywood Reporter reports that Perfect Crown has delivered Disney+'s biggest K-drama debut to date after launching on April 10, giving Disney a timely ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "kentertechhub.com",
    "sourceUrl": "https://www.kentertechhub.com/disneys-k-drama-breakout-turns-up-heat-on-netflixs-korea-strategy/",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783092933618-3",
    "slug": "popular-k-drama-star-ham-so-won-has-been-hospitalized-following",
    "title": "Popular K-Drama star Ham So-won has been hospitalized following ...",
    "summary": "110 likes, 11 comments - zoomtv on July 3, 2026: \"Popular K-Drama star Ham So-won has been hospitalized following a sudden and frightening car crash.",
    "category": "trending",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaU9Mbygm7n/",
    "date": "2 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783092935378-4",
    "slug": "no-one-expected-this-collaboration-kim-nam-gil-one-of-koreas",
    "title": "No one expected this collaboration. Kim Nam-gil, one of Korea's ...",
    "summary": "On a warm June evening in Uijeongbu, Gyeonggi Province, a performance unfolded that would soon be etched in the memories of K-pop fans across South Korea and ...",
    "category": "trending",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaSjb7CBd4x/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783092935630-5",
    "slug": "korean-american-voice-actress-arden-cho-of-kpop-demon-hunters",
    "title": "Korean American voice actress Arden Cho of 'KPop Demon Hunters ...",
    "summary": "Korean American voice actress Arden Cho of 'KPop Demon Hunters' and her longtime sweetheart Christoper Lee have tied the knot in Italy.",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/nstonline/posts/showbiz-korean-american-voice-actress-arden-cho-of-kpop-demon-hunters-and-her-lo/1474323554729212/",
    "date": "4 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783092935841-6",
    "slug": "makeover-inspired-by-moving-actor-the-reality-series-idol-maker",
    "title": "Makeover inspired by 'Moving' actor The reality series \"Idol Maker ...",
    "summary": "Go Youn Jung has left fans stunned with a dramatic transformation for her latest role in the romantic drama Can This Love Be Translated, showcasing her ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KoreaClickers/posts/makeover-inspired-by-moving-actorthe-reality-series-idol-maker-transforms-global/1485413896958791/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783007801329-1",
    "slug": "engfa-has-spoken-out-denying-the-rumors-that-she-is-dating-reddit",
    "title": "Engfa has spoken out denying the rumors that she is dating ... - Reddit",
    "summary": "Because, for all, I know, Nawat might be seeing and reading this and I'm not giving him any more of my time and energy. Back to my excellent Korean show, Flower ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/ThaiGL/comments/1uh6wbk/engfa_has_spoken_out_denying_the_rumors_that_she/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783007803494-2",
    "slug": "upcoming-dramas-of-july-2026-on-netflix-prime-video-disney-plus",
    "title": "Upcoming Dramas of July 2026 On Netflix, Prime Video, Disney plus ...",
    "summary": "Spooky In Love on Netflix on July 18th. The Husband Korean drama on July 4th on Disney+. And on July 4th itself, a Korean drama named He Love in Sync on Disney+ ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaLWALYTXhQ/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783007805573-3",
    "slug": "8-new-kdramas-to-watch-in-july-2026-netflix-disney-plus-forbes",
    "title": "8 New KDramas To Watch In July 2026: Netflix, Disney Plus - Forbes",
    "summary": "Summary · The Husband: July 4, KBS2 / Disney+ · Family Relationship Certificate/Family Register: July 6, MBC · Dream to You/Dear to You: July 13, ENA · Spooky in ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "forbes.com",
    "sourceUrl": "https://www.forbes.com/sites/hannahabraham/2026/06/30/8-new-kdramas-to-watch-in-july-2026-netflix-disney-plus/",
    "date": "2 days ago",
    "image": "https://imageio.forbes.com/specials-images/imageserve/6a4418bf95fc6cfcf645ec5b/0x0.jpg?format=jpg&amp;height=900&amp;width=1600&amp;fit=bounds",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1783007809533-4",
    "slug": "july-2026-korean-drama-premieres-on-disney-hulu-and-netflix",
    "title": "July 2026 Korean drama premieres on Disney, Hulu, and Netflix",
    "summary": "JULY 2026 Korean drama premieres: \"The Husband\" (July 4) — Namkoong Min, Lee Seol, Kim Dae-myung Where to watch: Disney+ / Hulu \"Love in Sync\" (July...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/6626236890731516/posts/27759070167021548/",
    "date": "18 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783007812764-5",
    "slug": "new-k-dramas-for-july-2026-where-to-watch-0407-love-in-sync",
    "title": "New K-Drama's for July 2026 Where to watch? 04/07: Love In Sync ...",
    "summary": "New K-Drama's for July 2026 Where to watch? 04/07: Love In Sync (U+Mobile/Disney+) 04/07: The Husband (KBS2/Disney+) 06/07: Family Register (MBC/Kocowa+)",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaQqthtuCMd/",
    "date": "21 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1783007814841-6",
    "slug": "korean-dramas-for-july-2026-july-4-thehusband-disney-july-4",
    "title": "Korean Dramas for July 2026 July 4: #TheHusband - Disney+ July 4",
    "summary": "Upcoming K-Dramas Premiering on Netflix in 2026: 1. The Wonderfools 2. Bloodhounds S2 3. Show Business 4. East Palace 5. Boyfriend On Demand 6. The Art Of ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KDramaBuddiesPh/posts/korean-dramas-for-july-2026july-4-thehusband-disneyjuly-4-loveinsync-disneyjuly-/1011823401204269/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782924194435-1",
    "slug": "the-east-palace-official-trailer-netflix-eng-sub-youtube",
    "title": "The East Palace | Official Trailer | Netflix [ENG SUB] - YouTube",
    "summary": "Comments ; Top 10 Upcoming Kdramas July 2026 || Watch with Trailer!! Bubble Cinema · 24K views ; 20 K-Drama Couples With HUGE Age Gaps (Did They Last?) · New. 75K ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=loicGWWNs2I",
    "date": "17 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782924197014-2",
    "slug": "the-moment-he-stops-asking-nicely-agent-kim-reactivated-youtube",
    "title": "The moment he stops asking nicely | Agent Kim Reactivated - YouTube",
    "summary": "Comments ; 20 K-Drama Couples With HUGE Age Gaps (Did They Last?) · New. 76K views ; Inspector Han Rim Outsmarts The Bully | Teach You A Lesson | Netflix ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=PvPrzEMzZT0",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782924199678-3",
    "slug": "we-are-all-good-prime-delivers-to-stars-hollow-can-you-spot-the",
    "title": "We are all good, Prime delivers to Stars Hollow, can you spot the ...",
    "summary": "The fan-favorite series will leave Netflix on June 30, 2026, with Prime ... The original seven-season series will also remain available on Hulu and Disney+ ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaOUNJsCBMk/",
    "date": "19 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782924201639-4",
    "slug": "notes-from-the-last-row-now-playing-netflix-eng-sub-youtube",
    "title": "Notes from the Last Row | Now Playing | Netflix [ENG SUB] - YouTube",
    "summary": "Notes from the Last Row is now playing, only on Netflix: https://www.netflix.com/title/82032598 A literature professor discovers a student's talent and ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=reMysq0koWM",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782924203899-5",
    "slug": "we-are-all-good-prime-delivers-to-stars-hollow-can-you-spot-the-smil",
    "title": "We are all good, Prime delivers to Stars Hollow, can you spot the smil...",
    "summary": "- Keep an eye on official platform announcements for any future move to Max or other services. Takeaway Gilmore Girls will leave Netflix U.S. on July 1, 2026 ( ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@primevideo/video/7657300872807959821",
    "date": "19 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782924206424-6",
    "slug": "agent-kim-reactivated-episode-3-4-pre-release-so-ji-sub-youtube",
    "title": "Agent Kim Reactivated | Episode 3-4 Pre-Release | So Ji Sub - YouTube",
    "summary": "In the drama, former elite spy Manager Kim conceals his dangerous past while living as an ordinary single father, but when his beloved daughter Min Ji is ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=nZBwFuqs2Us",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782837198790-1",
    "slug": "new-on-netflix-in-july-2026-50-movies-and-series-youtube",
    "title": "New on NETFLIX in JULY 2026! (50+ Movies and Series) - YouTube",
    "summary": "Les nouveautés Films et Séries, Documentaires qui arrivent sur Netflix France en Juillet 2026 ! Pour Suivre les Actus en Direct ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=uEBdTDx_DfY",
    "date": "24 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782837201689-2",
    "slug": "have-you-met-joo-dee-instagram",
    "title": "Have you met Joo Dee? - Instagram",
    "summary": "Those are my C-drama and K-drama updates for right now, but I will be sure ... Doctor on the Edge NOW STREAMING ON DISNEY+ Subscription required.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaK3VeXii9P/",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782837203471-3",
    "slug": "top-10-best-female-action-movies-on-netflix-youtube-and-disney",
    "title": "Top 10 Best Female Action Movies on Netflix, YouTube & Disney+",
    "summary": "Top 10 Best Female Action Movies on Netflix, YouTube & Disney+ | Must-Watch Action Movies Hello and Welcome to Asian Odyssey. We're heading back to our ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=yQ5RyzTQxtU",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782837205883-4",
    "slug": "the-bombing-of-pan-am-103-trailer-netflix-facebook",
    "title": "The Bombing of Pan Am 103 | Trailer | Netflix - Facebook",
    "summary": "The tragic bombing of a transatlantic flight over Scotland in 1988 unites the local police and the FBI in a hunt for the attackers. Based on a true...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/NetflixUK/videos/the-bombing-of-pan-am-103-trailer-netflix/1683452676137953/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782837210152-5",
    "slug": "promo-with-the-goat-whos-got-next-instagram",
    "title": "Promo with the goat. Who's got next! - Instagram",
    "summary": "2M likes, 19K comments - tomholland2013 on June 30, 2026: \"Promo with the goat. Who's got next ... netflix's profile picture · netflix. Netflix US. Follow.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaNf54Uqw1d/",
    "date": "15 minutes ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782837212141-6",
    "slug": "joe-lo-truglio-talks-new-comedy-movie-mets-jets-rams-and-more",
    "title": "Joe Lo Truglio Talks New Comedy Movie, Mets, Jets, Rams & More ...",
    "summary": "... New York Jets. Tune in to the Emmy-nominated Rich Eisen Show live weekdays from Noon to 3PM ET on Disney+, ESPN+, ESPN Radio, and streaming on SiriusXM channel ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=gVWIxVkoUSU",
    "date": "16 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782755333724-1",
    "slug": "top-4-korean-actors-whose-careers-were-rocked-by-major",
    "title": "Top 4 Korean Actors Whose Careers Were Rocked by Major ...",
    "summary": "Among them is the recent scandal surrounding actor Kim Soo-hyun and the late actress Kim Sae-ron. Allegations have emerged",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100064867832914/posts/top-4-korean-actors-whose-careers-were-rocked-by-major-controversieskim-seon-ho-/1464809549024626/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782755336122-2",
    "slug": "disbelief-and-frustration-over-a-high-profile-actress-instagram",
    "title": "disbelief and frustration over a high-profile actress ... - Instagram",
    "summary": "This viral X (formerly Twitter) thread perfectly captures the ongoing public fascination and controversy surrounding South Korean actress Kim Min-hee and ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaJvdJFSZsO/",
    "date": "16 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782755338225-3",
    "slug": "sana-addresses-outfit-controversy-and-myroyalnemesis-dating-buzz",
    "title": "Sana Addresses Outfit Controversy & #MyRoyalNemesis Dating Buzz",
    "summary": "Model and actress Hong Iso has personally denied recent dating rumors involving her Namjun. Taking to social media, Hong clarified that her is simply a close ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/ZAPZEEODK/posts/-weekly-headlines-top-5-sana-addresses-outfit-controversy-myroyalnemesis-dating-/1453519153485538/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782755339995-4",
    "slug": "did-reese-witherspoon-break-jake-gyllenhaals-heart-ossa",
    "title": "Did Reese Witherspoon Break Jake Gyllenhaal's Heart? | OSSA",
    "summary": "... news about the celebrities we love. ⭐ Our YouTube channel dishes up celebrity news and gossip on the stars you admire the most. SUBSCRIBE to our channel to ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=mdlr1gnd52M",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782755342528-5",
    "slug": "kdramahotgists-kdramahotgists-posts-x-twitter",
    "title": "kdramahotgists (@kdramahotgists) / Posts / X - Twitter",
    "summary": "Choi Min Sik Questions Why Young Celebrities Dating Is Still Treated Like a Scandal Actor Choi Min Sik appeared on Yoo Jae Suk's DdeunDdeun with Choi ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "x.com",
    "sourceUrl": "https://x.com/kdramahotgists?lang=en",
    "date": "3 days ago",
    "image": "https://pbs.twimg.com/profile_images/2043961016795705347/Fzt377vb_200x200.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782755344964-6",
    "slug": "new-k-drama-releases-to-watch-in-july-2026-on-netflix-disney-and",
    "title": "New K-Drama Releases To Watch In July 2026 On Netflix, Disney+, And ...",
    "summary": "Upcoming K-Dramas Premiering on Netflix in 2026: 1. The Wonderfools 2. Bloodhounds S2 3. Show Business 4. East Palace 5. Boyfriend On Demand 6. The Art Of Sarah ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/koreaboorewind/posts/new-k-drama-releases-to-watch-in-july-2026-on-netflix-disney-and-more/1060147443339676/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782649211516-1",
    "slug": "bring-the-child-chiefpriest-agrees-to-do-dna-on-national-tv-only",
    "title": "Bring The Child! Chiefpriest Agrees To Do DNA On National Tv Only",
    "summary": "... scandal; it's a high-stakes drama involving money, fame, denial, and a ... news, paternity drama, Cubana Chiefpriest updates, or viral socialite beefs, this is a",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=M4LOFlbDLHQ",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782649213992-2",
    "slug": "youre-welcome-jeo-ong-firstdayhigh-dance-trend-tiktok",
    "title": "You're welcome @Jeo Ong #FirstDayHigh | dance trend | TikTok",
    "summary": "Keywords: Arron Villaflor scandal investigation, viral video controversy, actor politician controversy, Filipina celebrity news, Arron Villaflor latest news ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@esnyrrr/video/7654922916051799316",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782649216236-3",
    "slug": "july-2026-is-packed-10-new-tv-series-you-cant-miss-youtube",
    "title": "July 2026 Is Packed! 10 New TV Series You Can't Miss - YouTube",
    "summary": "... on the Prairie 06:38 - Silo Season 3 Hello and welcome to Select10. If your watchlist is starting to feel stale, July 2026 is about to fix that. Netflix ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=dLKXTrWTEPg",
    "date": "21 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782649218347-4",
    "slug": "sharon-horgans-heartbreaking-true-crime-drama-lands-new-uk",
    "title": "Sharon Horgan's \"heartbreaking\" true-crime drama lands new UK ...",
    "summary": "The Twisted Tale of Amanda Knox starring Sharon with a specific release date yet to be announced. The series is also available to stream on Disney+ in the UK ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "digitalspy.com",
    "sourceUrl": "https://www.digitalspy.com/tv/ustv/a71692236/twisted-tale-of-amanda-knox-itv/",
    "date": "4 days ago",
    "image": "https://hips.hearstapps.com/hmg-prod/images/796d9016-5c24-4c9d-9b81-a695acd70166.jpg?crop=0.630xw:0.476xh;0.216xw,0.113xh&amp;resize=1200:*",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782649219178-5",
    "slug": "the-2nd-rule-of-fightclub-instagram",
    "title": "The 2nd rule of #fightclub - Instagram",
    "summary": "And the second rule of Fight Club is... English Transcript. OCR. New Movie Trailer – FROM DIRECTOR TAYLOR CHIEN USA FIFA WORLD CUP 2026 FIGHT CLUB ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaG6iHdPSQ5/",
    "date": "13 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782649221766-6",
    "slug": "furious-official-trailer-premieres-july-27-on-disney-youtube",
    "title": "Furious | Official Trailer | Premieres July 27 on Disney+ - YouTube",
    "summary": "FURIOUS. A new drama from Liz Meriwether, starring Emmy Rossum, Lola Petticrew, Scoot McNairy, and Quincy Tyler Bernstine. Furious premieres July 27 on ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=KlsfuIlfzmA",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782562476059-1",
    "slug": "frank-edoho-turns-upcoming-rapper-after-chike-and-sandra-heartbreak",
    "title": "Frank Edoho Turns Upcoming Rapper After Chike & Sandra Heartbreak",
    "summary": "... Korea! Subscribe for more on Naija dramas, celebrity scandals, and inspiring comeback stories. #FrankEdoho, #ChikeSandra, #FrankRapper, #NaijaDrama ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=RdCzBzdGi58",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782562478910-2",
    "slug": "new-k-drama-releases-to-watch-in-july-2026-on-netflix-disney",
    "title": "New K-Drama Releases To Watch In July 2026 On Netflix, Disney+ ...",
    "summary": "New K-Drama Releases To Watch In July 2026 On Netflix, Disney+, And More · 1. The Husband – July 4 · 2. Love in Sync – July 4 · 3. Family Register – July 6 · 4. The ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "koreaboo.com",
    "sourceUrl": "https://www.koreaboo.com/lists/new-k-dramas-july-korean-shows-release-dates-netflix/",
    "date": "2 days ago",
    "image": "https://image.koreaboo.com/2026/06/new-k-dramas-july-2026.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782562481673-3",
    "slug": "disney-escalates-k-drama-push-as-netflix-doubles-down-on-korea",
    "title": "Disney Escalates K-Drama Push as Netflix Doubles Down on Korea",
    "summary": "The Hollywood Reporter also reports that Netflix unveiled a 2026 Korean slate spanning 33 series ... Korean Drama 'Perfect Crown' Heading to Disney+ in 2026, ' ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "kentertechhub.com",
    "sourceUrl": "https://www.kentertechhub.com/disney-escalates-k-drama-push-as-netflix-doubles-down-on-korea/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782562484824-4",
    "slug": "k-content-fact-why-are-korean-dramas-released-globally-on",
    "title": "K-CONTENT FACT Why are Korean dramas released globally on ...",
    "summary": "As the world's fascination with Korean dramas continues to soar, June 2026 promises an enticing slate of fresh K-drama premieres that cater to the genre's ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DZ6-1itkVh2/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782562486840-5",
    "slug": "korean-drama-trending-2026-in-disney-tiktok",
    "title": "Korean Drama Trending 2026 in Disney | TikTok",
    "summary": "Doctor On The Edge Disney+ premiere, romantic medical comedy series 2026, Korean drama new release June 1, 12 episode K-drama schedule, Monday Tuesday K-drama ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/korean-drama-trending-2026-in-disney",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782562488822-6",
    "slug": "seung-yeon-tiktok",
    "title": "장승연 seung yeon 님 - TikTok",
    "summary": "K-Pop idols married actresses, celebrity couples, Korean celebrity marriages, K-Pop stars, drama actors, famous Korean couples, idol-actress relationships ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@seung_monkey/video/7655344443666697492",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782491311651-1",
    "slug": "farah-khan-and-riteish-deshmukh-spill-the-beans-on-the-show",
    "title": "Farah Khan & Riteish Deshmukh SPILL the beans on the show!",
    "summary": "... news channel that provides the audience with the latest Bollywood updates, breaking news, celebrity and television gossip. It features a vibrant mix of ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=eBiVm4Sy8XA",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782491314659-2",
    "slug": "july-2026-is-stacked-with-new-tv-shows-heres-what-to-watch",
    "title": "July 2026 Is STACKED With New TV Shows — Here's What to Watch!",
    "summary": "AVATAR: THE LAST AIRBENDER (2024) S2 PREMIERE (ON NETFLIX) JUNE 25, 2026 IMDb- 7.2 #14. ELLE (2026) PREMIERE (ON PRIME VIDEO) JULY 1, 2026 NOT RATED #13. X-MEN ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=9rlV8qH8ZQI",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782491317727-3",
    "slug": "upcoming-2026-series-releases-on-netflix-prime-video-hbo-max",
    "title": "Upcoming 2026 Series Releases on Netflix, Prime Video, HBO Max ...",
    "summary": "Se surpreenda com os próximos lançamentos de séries em 2026 na Netflix, Amazon Prime Video, HBO Max, Disney+, Apple TV, Paramount+ e Globoplay.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=LkKdDJvlQcQ&vl=en-US",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782491320096-4",
    "slug": "psst-we-have-a-special-announcement-ahead-instagram",
    "title": "Psst... we have a special announcement. Ahead ... - Instagram",
    "summary": "129K likes, 590 comments - blizzard on June 25, 2026: \"Psst... we have a special announcement. Ahead of their upcoming U.S. tour, it's going to be a ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DaA8U6ptPOF/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782491322536-5",
    "slug": "miraculous-secrets-trailer-new-digital-series-youtube",
    "title": "MIRACULOUS SECRETS TRAILER | New Digital Series - YouTube",
    "summary": "... on Netflix, Disney Channel & Disney+ MIRACULOUS - TALES OF LADYBUG & CAT NOIR OFFICIAL YOUTUBE CHANNEL Two high-school students, Marinette and Adrien, are ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=YOIT7Q8vQuA",
    "date": "1 hour ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782491325360-6",
    "slug": "teach-you-a-lesson-genre-youth-romance-drama",
    "title": "Teach You a Lesson (가르쳐 줄게) Genre: Youth, Romance, Drama ...",
    "summary": "Genres: Action, Thriller, Comedy, Country: South Korea Type: Drama Episodes: 10. Aired: Jun 5, 2026. Aired On: Friday Original Network: Netflix",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZ5hMcuhJJe/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782405567976-1",
    "slug": "breaking-celebrity-news-entertainment-news-and-celeb-gossip",
    "title": "Breaking Celebrity News, Entertainment News and Celeb Gossip",
    "summary": "Get the latest news on celebrity scandals, engagements, and divorces! Check out our breaking stories on Hollywood's hottest stars!",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "eonline.com",
    "sourceUrl": "https://www.eonline.com/news",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782405570200-2",
    "slug": "police-clears-kimsoohyun-from-kimsaerons-death-instagram",
    "title": "Police clears #KimSooHyun from #KimSaeRon's death - Instagram",
    "summary": "Kim Se-eui, the representative of HoverLab (Gaseyeon), was arrested on charges of defaming actor Kim Soo-hyun by using AI to manipulate the voice of the late ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZ9kjfvCE0J/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782405572127-3",
    "slug": "after-hyeri-its-rare-to-see-korean-celebrities-publicly-call-things-out",
    "title": "After Hyeri, it's rare to see Korean celebrities publicly call things out ...",
    "summary": "Seo Hyun Jin Is A Victim of 2.6 Billion KRW Rental Fraud Actress Seo Hyun Jin has reportedly fallen victim to a jeonse (rental) scam. According to the ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/61551933150668/posts/after-hyeri-its-rare-to-see-korean-celebrities-publicly-call-things-out-on-insta/122316434786064438/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782405574504-4",
    "slug": "mailbag-for-june-19-2026-by-laineygossip-the-squawk",
    "title": "Mailbag for June 19, 2026 - by LaineyGossip - The Squawk",
    "summary": "This week there's been a huge media scandal that intersects athletes and idols from South Korea. I am obsessed with this story, and not just because I love ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "thesquawk.substack.com",
    "sourceUrl": "https://thesquawk.substack.com/p/mailbag-for-june-19-2026",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782318907915-1",
    "slug": "in-hollywood-a-scandal-starts-after-an-arrest-but-in-korea-a-facebook",
    "title": "in Hollywood, a scandal starts after an arrest, but in Korea, a ... - Facebook",
    "summary": "Among them is the recent scandal surrounding actor Kim Soo-hyun and the late actress Kim Sae-ron. ... Actor Cho Jin Woong immediately quit acting after news broke ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/TheBrideofWaterGod/posts/in-hollywood-a-scandal-starts-after-an-arrest-but-in-korea-a-scandal-starts-when/1033571575684575/",
    "date": "18 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782318910315-2",
    "slug": "south-korean-actor-kim-soo-hyun-has-been-officially-cleared-by-police-of",
    "title": "South Korean actor Kim Soo-hyun has been officially cleared by police of ...",
    "summary": "South Korean actor Kim Soo-hyun has been officially cleared by police of allegations that he was romantically involved with the late actress Kim Sae-ron while ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KimSooHyunShiPhilippines/posts/south-korean-actor-kim-soo-hyun-has-been-officially-cleared-by-police-of-allegat/1616337533489836/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782318912361-3",
    "slug": "breaking-gaseyeon-head-kim-se-ui-indicted-and-arrested",
    "title": "BREAKING GASEYEON HEAD Kim Se-ui INDICTED & ARRESTED ...",
    "summary": "South Korean actor Kim Soo-hyun has been officially cleared by police of allegations that he was romantically involved with the late actress Kim Sae-ron ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZ7r02oprCi/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782318914820-4",
    "slug": "park-min-young-wikipedia",
    "title": "Park Min-young - Wikipedia",
    "summary": "Park Min-young (Korean: 박민영 ; born March 4, 1986), also known as Rachel Park, is a South Korean actress. She rose to fame in the historical coming-of-age ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Park_Min-young",
    "date": "2 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/20250625_Park_Min-young_TAG_Heuer_PhotoCall.jpg/960px-20250625_Park_Min-young_TAG_Heuer_PhotoCall.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782318917588-5",
    "slug": "entertainment-and-arts-latest-news-and-updates-bbc",
    "title": "Entertainment & Arts | Latest News & Updates - BBC",
    "summary": "Get all the latest news, live updates and content about Entertainment & Arts from across the BBC.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "bbc.com",
    "sourceUrl": "https://www.bbc.com/culture/entertainment-news",
    "date": "17 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782318917809-6",
    "slug": "celebrity-antics-often-blur-the-lines-of-public-and-private-life-as-seen-with",
    "title": "Celebrity antics often blur the lines of public and private life, as seen with ...",
    "summary": "In a hilarious turn of events, a popular Korean actress found herself needing a lift from her husband after a night of heavy drinking. This amusing incident has ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DZ1XKMQGVxn/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782234213030-1",
    "slug": "south-korean-actor-cheating-news-tiktok",
    "title": "South Korean Actor Cheating News | TikTok",
    "summary": "South Korean actor Kim Soo-hyun denied allegations that he dated deceased actress Kim Sae-ron when she was underage, saying in tears that he could not \"admit ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/south-korean-actor-cheating-news",
    "date": "22 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782234215932-2",
    "slug": "a-south-korean-woman-named-yang-has-been-sentenced-to-four",
    "title": "A South Korean woman named Yang has been sentenced to four ...",
    "summary": "A South Korean court has sentenced a woman in her 20s to four years in prison for blackmailing England club football star Son Heung-min. She, along with her ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/upsoclthecracks/posts/a-south-korean-woman-named-yang-has-been-sentenced-to-four-years-in-prison-for-a/1050116667680653/",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782234218192-3",
    "slug": "every-k-drama-manhwa-adaptation-coming-in-2026-facebook",
    "title": "Every K-Drama Manhwa Adaptation Coming in 2026 ... - Facebook",
    "summary": "Upcoming K-Dramas Premiering on Netflix in 2026: 1. The Wonderfools 2. Bloodhounds S2 3. Show Business 4. East Palace 5. Boyfriend On Demand 6. The Art Of Sarah ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/adultswholovecartoons/posts/every-k-drama-manhwa-adaptation-coming-in-2026-where-to-watch-read-more-/1474285754745107/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782234220437-4",
    "slug": "disneys-new-asia-streaming-boss-on-k-drama-sports-and-the",
    "title": "Disney's New Asia Streaming Boss on K-Drama, Sports and the ...",
    "summary": "Its growing investments in K-drama have yielded some of Disney+'s most welcome surprises of 2026: Perfect Crown, an alternate-reality romantic comedy, became ...",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "hollywoodreporter.com",
    "sourceUrl": "https://www.hollywoodreporter.com/business/business-news/disney-new-asia-streaming-boss-korean-drama-sports-japan-1236627088/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782234223093-5",
    "slug": "the-east-palace-official-teaser-netflix-eng-sub-youtube",
    "title": "The East Palace | Official Teaser | Netflix [ENG SUB] - YouTube",
    "summary": "Comments ; Top 9 Korean Series on Disney+ That Are Driving Everyone CRAZY | K-Dramas. WWS ASIAN · 50K views ; Top 10 Best NEW Anime of Spring 2026. ANIME SCAN ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=Lyy9Ev-d9Lk",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782234223992-6",
    "slug": "new-k-drama-releases-of-the-week-june-22-28-gq-india",
    "title": "New K-drama releases of the week (June 22-28) - GQ India",
    "summary": "Notes from the Last Row, See You at Work Tomorrow!, Agent Kim Reactivated and Doctor on the Edge are new K-drama releases of the week (June 22-28, 2026) on ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "gqindia.com",
    "sourceUrl": "https://www.gqindia.com/content/new-k-drama-releases-of-the-week-june-22-28-12-new-korean-dramas-streaming-on-netflix-and-other-ott-platforms",
    "date": "1 day ago",
    "image": "https://assets.gqindia.com/photos/6a38e4a1e8014a3c2b0f60da/16:9/w_1280,c_limit/New-K-drama-releases-of-the-week-June-22-28-2026.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782158334916-1",
    "slug": "of-the-several-false-allegations-made-against-actor-kim-soo-hyun-the",
    "title": "Of the several false allegations made against actor Kim Soo-hyun, the ...",
    "summary": "Kim Sae-ron scandal. Prosecutors have requested an arrest warrant for the Garosero head for allegedly spreading false claims and using AI forged audio to ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DZ4yul6gcXe/",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782158337162-2",
    "slug": "4-kdrama-actors-who-were-canceled-after-school-bullying-allegations",
    "title": "4 KDrama Actors Who Were Canceled After School Bullying Allegations ...",
    "summary": "Song Ha Yoon became embroiled in controversy after allegations surfaced claiming she had participated in group violence and bullying during her high school ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/yeppeungudeul/posts/4-kdrama-actors-who-were-canceled-after-school-bullying-allegations-some-of-them/1588485749548944/",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782158339280-3",
    "slug": "the-next-victim-could-be-anyone-a-powerful-facebook",
    "title": "\"THE NEXT VICTIM COULD BE ANYONE.\" A powerful ... - Facebook",
    "summary": "Kim Soo Hyun filed a defamation lawsuit against YouTuber Kim Se-ui and the family of late actress Kim Sae-ron, actor Kim Soo- hyun's recent scandal as a case ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KimSooHyunShiPhilippines/posts/the-next-victim-could-be-anyone-a-powerful-statement-by-attorney-khosangrock-exp/1614969456959977/",
    "date": "20 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782158340833-4",
    "slug": "in-entertainment-news-is-news-it-all-depends-on-how-you-spin-the-news",
    "title": "In entertainment news is news, it all depends on how you spin the news ...",
    "summary": "In entertainment news is news, it all depends on how you spin the news, some scandals might help you blow. Jmaier actor/ Director.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/EpicRadio99.3fm/posts/in-entertainment-news-is-news-it-all-depends-on-how-you-spin-the-news-some-scand/1520663806739653/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782158341070-5",
    "slug": "an-absolute-powerhouse-of-an-actor-after-completely-stealing-our",
    "title": "An absolute powerhouse of an actor. After completely stealing our...",
    "summary": "The legal battle surrounding Korean actor Kim Soo-hyun brings to light the precariousness of celebrity endorsements ences of protracted investigations. media ...",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@koreannatic/video/7652788617403698454",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782158343831-6",
    "slug": "korean-actress-who-are-dating-tiktok",
    "title": "Korean Actress Who Are Dating | TikTok",
    "summary": "South Korean actress Han So Hee has addressed her alleged “pathetic” Instagram story to Girl's Day Hyeri amid the dating rumors between her and Hyeri's ex- ...",
    "category": "gossip",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/korean-actress-who-are-dating",
    "date": "4 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782055209113-1",
    "slug": "5-korean-dramas-releasing-in-june-2026-from-doctor-on-the-imdb",
    "title": "5 Korean Dramas Releasing In June 2026: From Doctor On The ... - IMDb",
    "summary": "The month also marks Lee Jae-wook's comeback in a delightful medical slice-of-life drama. Let's take a look! 1. Doctor On The Edge Release Date: June 1, 2026 ( ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/news/ni65862550/",
    "date": "15 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782055211163-2",
    "slug": "list-of-dramas-aired-in-korea-by-network-in-2026-dramawiki",
    "title": "List of Dramas aired in Korea by Network in 2026 - DramaWiki",
    "summary": "List of Dramas aired or airing in Korea by Network in 2026. Only drama time-slots that are usually used to air first-time airing locally produced dramas are ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "wiki.d-addicts.com",
    "sourceUrl": "https://wiki.d-addicts.com/List_of_Dramas_aired_in_Korea_by_Network_in_2026",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782055213089-3",
    "slug": "who-knew-gwi-ma-could-sound-so-sweet-thank-you-lee",
    "title": "Who knew Gwi-Ma could sound so sweet?! Thank you Lee ...",
    "summary": "Gwi-Ma, Lee Byung-hun. Lee Jun-young also known as Jun has solidified his status as one of South Korea's most versatile all-rounder entertainers. Korean ...",
    "category": "trending",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZzDsUNnKV5/",
    "date": "7 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1782055215344-4",
    "slug": "asian-game-shows-particularly-in-japan-and-south-korea",
    "title": "Asian game shows, particularly in Japan and South Korea ...",
    "summary": "Asian game shows, particularly in Japan and South Korea, have become famous for turning the weirdest ideas imaginable into primetime entertainment.",
    "category": "trending",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZyE2DxuUTY/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782055216882-5",
    "slug": "haiden-henderson-age-birthday-music-and-celeb-connections",
    "title": "Haiden Henderson: age, birthday, music & celeb connections",
    "summary": "Quick guide to Haiden Henderson — age, birthday, new song news, and links.",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@haidenhenderson/video/7652764838699093279",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1782055219257-6",
    "slug": "bts-said-20-and-i-took-it-personally",
    "title": "BTS said 2.0 and I took it personally",
    "summary": "57K likes, 510 comments - themermaidscales on June 18, 2026: \"BTS said 2.0 and I took it personally✨\".",
    "category": "trending",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZufr5goXNL/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781961404539-1",
    "slug": "comment-your-favorite-kdrama-koreandrama-instagram",
    "title": "comment your favorite #kdrama #koreandrama ... - Instagram",
    "summary": "Korean Dramas coming in June 2026 Doctor On The Edge Cast: Lee Jae Wook, Shin Ye Eun Genre: Medical, Romance Episodes: 12 [Disney+] Date: June 1, 2026 Teach ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZxdkxhSw1y/",
    "date": "22 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781961406781-2",
    "slug": "from-2016-now-2026-the-most-popular-k-dramas-kdrama",
    "title": "From 2016 Το Now 2026: The Most Popular K-Dramas #kdrama ...",
    "summary": "Perfect Crown: Releasing 2026 on Disney+; stars IU & Byeon Woo-seok The Remarried Empress: Expected H2 2026; will be released on Netflix.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DZuYOQflP0Z/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781961408482-3",
    "slug": "trishapaytas-trishlikefish88s-video-of-george-glass",
    "title": "trishapaytas (@trishlikefish88)’s video of george glass",
    "summary": "As a Korean American who loves KPOP seeing Trisha Paytas come out with a KPOP song was not on my 2026 bingo card | also please enjoy my legit first reaction ...",
    "category": "trending",
    "author": "Dana Kim",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@trishlikefish88/video/7652396804478160142",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781961410439-4",
    "slug": "on-jun-17-actress-joanne-peh-took-to-tiktok-live-to-speak",
    "title": "On Jun. 17, actress Joanne Peh took to TikTok live to speak ...",
    "summary": "On Jun. 17, actress Joanne Peh took to TikTok live to speak out about an allegedly disrespectful encounter with a Chinese merchant she was supposed to host ...",
    "category": "trending",
    "author": "Hana Cho",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@mothershipsg/video/7653016606406184210",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781961410785-5",
    "slug": "thais-ramone-domestic-battery-arrest-bodycam-footage",
    "title": "Thais Ramone Domestic Battery Arrest: Bodycam Footage ...",
    "summary": "TMZ obtained police bodycam video of Thais Ramone's domestic battery arrest involving estranged husband Patrick Mendes.",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@tmz/video/7652536463514488078",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781961411130-6",
    "slug": "indie-horror-hit-obsession-has-surged-past-the-300-million",
    "title": "Indie horror hit Obsession has surged past the $300 million ...",
    "summary": "Directed by Curry Barker and starring Inde Navarrette and Michael Johnston, the Focus Features release has continued to outperform expectations with unusually ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@dailymail/video/7653038857637711117",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781890864642-1",
    "slug": "itzy-yuna-has-been-cast-as-the-female-lead-in-the-upcoming-netflix",
    "title": "ITZY Yuna has been cast as the female lead in the upcoming Netflix ...",
    "summary": "ITZY Yuna has been cast as the female lead in the upcoming Netflix Original K-Drama Do Not Cross The Wall. Also it's on Netflix too! Nam Joohyuk & Lee Yidam to ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kpop/comments/1u8apev/itzy_yuna_has_been_cast_as_the_female_lead_in_the/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781890866783-2",
    "slug": "kpopangel-k-pop-news-k-drama-updates-idol-comebacks",
    "title": "KpopAngel | K-Pop News, K-Drama Updates, Idol Comebacks ...",
    "summary": "KpopAngel is a global Korean entertainment platform covering K-Pop news, K-Drama updates, idol comebacks, BTS news, BLACKPINK news, editor-written stories, ...",
    "category": "trending",
    "author": "Soo Min Lee",
    "source": "kpopangel.com",
    "sourceUrl": "https://www.kpopangel.com/",
    "date": "6 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781890867946-3",
    "slug": "after-the-backlash-jtbc-the-korean-broadcaster-that-posted",
    "title": "After the backlash, JTBC, the Korean broadcaster that posted ...",
    "summary": "After the backlash, JTBC, the Korean broadcaster that posted the audio, clarified that the remarks were not from their own reporters, and were not noticed ...",
    "category": "trending",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZwXJw8MLGi/",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781890870992-4",
    "slug": "yu-jae-seok-asks-for-hyorisoo-collab-iconic-k-variety",
    "title": "Yu Jae Seok Asks for HYORISOO Collab: Iconic K-Variety ...",
    "summary": "Yu Jae Seok Asks for HYORISOO Collab: Iconic K-Variety Moment. The clip captures a standout K-variety moment: Yu Jae Seok asking for a HYORISOO collaboration.",
    "category": "trending",
    "author": "Hana Cho",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@kocowa.official/video/7652101070562331918",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781890873158-5",
    "slug": "latest-k-pop-news-k-drama-headlines-and-idol-comebacks",
    "title": "Latest K-Pop News, K-Drama Headlines & Idol Comebacks",
    "summary": "fresh K-pop headlines, BTS. Anitta and Rema team up. In Talks To Star. Actor Ha Jung Woo may star in the prequel film trilogy of “Inside Men”!On. Kang Mina ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "kpopangel.com",
    "sourceUrl": "https://www.kpopangel.com/news",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781890873232-6",
    "slug": "korea-shocked-when-raul-rangel-saved-goal-in-90th-minute",
    "title": "Korea Shocked When Raul Rangel Saved Goal in 90th Minute ...",
    "summary": "Korea Shocked When Raul Rangel Saved Goal in 90th Minute | Mexico vs South Korea Highlights, Fifa WC · Comments.",
    "category": "trending",
    "author": "Rina Baek",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=f2ZfuDHtj20",
    "date": "14 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781889900545-1",
    "slug": "entertainment-news-radarkpop",
    "title": "Entertainment News - Radarkpop",
    "summary": "Entertainment News. Korean Actor and YouTuber Caught Drink-Driving After Dine-and-Dash Report Sparks Fresh Concerns Over Celebrity Accountability.",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "radarkpop.com",
    "sourceUrl": "https://www.radarkpop.com/tag/entertainment-news/",
    "date": "1 day ago",
    "image": "https://storage.ghost.io/c/00/56/005678f5-e650-4ea7-8a5b-5f70aca0f930/content/images/size/w1200/2026/06/publication-cover.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781889904004-2",
    "slug": "are-there-any-other-upcoming-kdramas-that-you-guys-are-excited-for",
    "title": "Are there any other upcoming kdramas that you guys are excited for ...",
    "summary": "June 2026 K-DRAMA WATCHLIST Doctor on the Edge (닥터 섬보이) Release Date: June 1 Genre: Medical, Romance Network: ENA / Genie Tv / Disney+ Teach You A ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZxcC91zaso/",
    "date": "2 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781889906405-3",
    "slug": "who-else-is-excited-for-nam-joo-hyuks-comeback-after-3-years",
    "title": "Who else is excited for Nam Joo-hyuk's comeback after 3 years ...",
    "summary": "Cho Seungwoo, Roh Yoonseo, and Nam Joohyuk's upcoming Horror drama \"The East Palace\" is scheduled for release on Netflix on July 17th.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1u4x3i9/who_else_is_excited_for_nam_joohyuks_comeback/",
    "date": "6 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781889907903-4",
    "slug": "south-korean-actresses-in-their-40s-dominate-the-global-facebook",
    "title": "South Korean actresses in their 40s dominate the global ... - Facebook",
    "summary": "Today, we present you with the list of the 10 most beautiful actresses in South Korea. 1. Park Shin Hye Park Shin Hye is considered one of Korea's most ...",
    "category": "trending",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/bird.han.488458/posts/south-korean-actresses-in-their-40s-dominate-the-global-entertainment-industry-w/1040073518668036/",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781889909993-5",
    "slug": "photos-by-allkpop-allkpop-june-19-2026-instagram",
    "title": "Photos by allkpop (@allkpop) · June 19, 2026 - Instagram",
    "summary": "Today's K-pop updates. Girls' Generation's Sooyoung just broke up with her boyfriend Jung Kyung Ho after dating for 14 years. They apparently grew apart due to ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DZw3XM2gQB6/",
    "date": "7 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781889913153-6",
    "slug": "top-10-korean-celebrities-who-are-not-fully-korean-or-have-mixed",
    "title": "Top 10 Korean Celebrities Who Are Not Fully Korean or Have Mixed ...",
    "summary": "Instead of letting those experiences hold her back, she turned them into a source of confidence Today, she is one of K-pop's most successful solo artist and a ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100080146298347/videos/top-10-korean-celebrities-who-are-not-fully-korean-or-have-mixed-heritage-%EF%B8%8F/2847854512219873/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781889015798-1",
    "slug": "love-kim-soo-hyun-facebook",
    "title": "Love Kim Soo Hyun - Facebook",
    "summary": "Investigators concluded that the rumors raised against the actor completely lacked credibility, finding that AI voice manipulation and forged KakaoTalk chat ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/LoveSoohyunshii/posts/%F0%9D%97%9E%F0%9D%97%9C%F0%9D%97%A0-%F0%9D%97%A6%F0%9D%97%A2%F0%9D%97%A2%F0%9D%97%9B%F0%9D%97%AC%F0%9D%97%A8%F0%9D%97%A1-%F0%9D%97%9A%F0%9D%97%98%F0%9D%97%94%F0%9D%97%A5%F0%9D%97%A6-%F0%9D%97%A8%F0%9D%97%A3-%F0%9D%97%99%F0%9D%97%A2%F0%9D%97%A5-%F0%9D%97%96%F0%9D%97%A2%F0%9D%97%A0%F0%9D%97%98%F0%9D%97%95%F0%9D%97%94%F0%9D%97%96%F0%9D%97%9Eactor-kim-soo-hyun-is-preparing-to-return-to-th/1603558875106741/",
    "date": "7 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781889018583-2",
    "slug": "breaking-celebrity-news-entertainment-news-and-celeb",
    "title": "Breaking Celebrity News, Entertainment News and Celeb ...",
    "summary": "Get the latest news on celebrity scandals, engagements, and divorces! Check out our breaking stories on Hollywood's hottest stars!",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "eonline.com",
    "sourceUrl": "https://www.eonline.com/ca/news",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781889020121-3",
    "slug": "moon-ga-young-choi-woo-shik-and-heo-nam-jun-in-one-k-drama",
    "title": "Moon Ga Young, Choi Woo Shik and Heo Nam Jun in one K-Drama ...",
    "summary": "A star-studded cast is coming together for a brand-new romance drama! Choi Woo Shik, Mun Ka Young, Heo Nam Jun, Yoo Jae Myung, Kang Han Na, Kim Yeo Jin, ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZxAm6BOMBy/",
    "date": "6 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781889022598-4",
    "slug": "south-korean-actress-jin-ki-joo-is-gaining-renewed-online-attention",
    "title": "South Korean actress Jin Ki-joo is gaining renewed online attention ...",
    "summary": "South Korean actress Jin Ki-joo is gaining renewed online attention after an old farewell letter she wrote during her early office career resurfaced on social ...",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/ManilaBulletin/posts/south-korean-actress-jin-ki-joo-is-gaining-renewed-online-attention-after-an-old/1490185329816335/",
    "date": "21 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781889024994-5",
    "slug": "leaked-remarks-about-son-heung-mins-military-exemption",
    "title": "Leaked remarks about Son Heung-min's military exemption ...",
    "summary": "Korean media has a habit of treating their stars badly. 1d. 30. Hannah Trivass ... #celebrity #actress #actor #usa (91). Mar 15, 2026 · 105 views. See more.",
    "category": "gossip",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/NBCBayArea/videos/leaked-remarks-about-son-heung-mins-military-exemption-sparked-backlash-canceled/2199436910803312/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781889028793-6",
    "slug": "netflixs-teach-you-a-lesson-actress-jin-ki-joo-is-going",
    "title": "Netflix's Teach You a Lesson actress Jin Ki-joo is going ...",
    "summary": "Netflix's Teach You a Lesson actress Jin Ki-joo is going viral in Korea for an old goodbye letter from her office days. When she left her first job, ...",
    "category": "trending",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DZpaQOaFKlV/",
    "date": "2026-06-19",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781888603512-1",
    "slug": "new-releases-on-disney-hulu-and-espn-in-june-2026",
    "title": "New Releases On Disney+, Hulu & ESPN In June 2026",
    "summary": "Doctor on the Edge, Disney+ & Hulu. This image is a teaser poster for the upcoming South Korean medical romance thriller drama \" Doctor on the Edge, Disney+ & ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "disneyplus.com",
    "sourceUrl": "https://www.disneyplus.com/explore/articles/new-to-disney-plus",
    "date": "2 days ago",
    "image": "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/4A8A2149432616128293AE7CAC7BBC4EF6A39239381188CA7B5BAD53DAAF7F6A/scale?format=webp&amp;width=1200",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781888605863-2",
    "slug": "best-korean-movie-to-watch-on-netflix-disney-viki-youtube",
    "title": "Best Korean Movie To Watch on Netflix, Disney+, Viki - YouTube",
    "summary": "Top 10 Best Crime Korean Dramas of 2026 | Best Korean Drama To Watch on Netflix, Disney+, Viki · ASMR Addictive Fast Tapping Collection For Deep Sleep & Anxiety ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=YR0fsA8CeBg",
    "date": "3 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781888608443-3",
    "slug": "k-celebs-who-cut-ties-with-their-parents-instagram",
    "title": "K-Celebs Who Cut Ties With Their Parents - Instagram",
    "summary": "She took singing, dancing, Japanese lessons, preparing for debut. But instead of becoming a K-pop star, she became one of the Korea's most successful actresses.",
    "category": "trending",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZvrSrBylMt/",
    "date": "17 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781888610620-4",
    "slug": "yoon-eun-hye-remains-active-in-the-entertainment-industry-as-a",
    "title": "Yoon Eun-hye remains active in the entertainment industry as a ...",
    "summary": "Yoon Eun-hye remains active in the entertainment industry as a singer, actress, and creator. Best known for her iconic roles in Princess Hours and Coffee Prince ...",
    "category": "trending",
    "author": "Hana Cho",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/AllKoreanCelebrities/posts/yoon-eun-hye-remains-active-in-the-entertainment-industry-as-a-singer-actress-an/1645440140915443/",
    "date": "20 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781888612478-5",
    "slug": "5-korean-stars-whi-change-their-lives-thanks-to-their",
    "title": "5 KOREAN STARS WHI CHANGE THEIR LIVES THANKS TO THEIR ...",
    "summary": "5 KOREAN STARS WHI CHANGE THEIR LIVES THANKS TO THEIR SUPPORTING ROLES IN POPULAR KDRAMA #koreanstars.",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/chingunatics/videos/5-korean-stars-whi-change-their-lives-thanks-to-their-supporting-roles-in-popula/993688916968440/",
    "date": "12 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781888615752-6",
    "slug": "trending-news-did-this-shock-you-instagram",
    "title": "TRENDING NEWS: did this shock you? - Instagram",
    "summary": "Kwon Eunbin Announces Retirement and Departure from the Entertainment Industry #kpop #kpopnews #clc #kwoneunbin #spillthektea · 1 day ago. Transcript.",
    "category": "trending",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DZuwz59jmeN/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781806604926-1",
    "slug": "the-most-exciting-new-k-dramas-to-watch-in-2026-tatler-asia",
    "title": "The most exciting new K-dramas to watch in 2026 - Tatler Asia",
    "summary": "From romances like Can This Love Be Translated? to a fresh wave of modern K-dramas, 2026 is already promising a line-up that will entertain fans. Whether you ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "tatlerasia.com",
    "sourceUrl": "https://www.tatlerasia.com/lifestyle/entertainment/new-korean-dramas-to-watch",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781806606778-2",
    "slug": "8-korean-dramas-releasing-in-june-2026-where-to-watch-upcoming",
    "title": "8 Korean dramas releasing in June 2026 (+ Where to Watch) - #upcoming",
    "summary": "5d. Kdramas Night And Day. 󱢏. Agent Kim reactivated will now be available on Netflix to watch! 3d. 1. Profile photo of Silvia. Silvia Marzoli. So ji sub. 4d.",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KdramasNightAndDay/videos/8-korean-dramas-releasing-in-june-2026-where-to-watchupcoming-kdramalover/2073055106576914/",
    "date": "6 days ago",
    "image": "https://scontent-iad6-1.xx.fbcdn.net/v/t15.5256-10/722131502_1392199749384981_9170926134244873642_n.jpg?_nc_cat=106&amp;ccb=1-7&amp;_nc_sid=a27664&amp;_nc_ohc=CRm7Q4DfbWUQ7kNvwEWCdzZ&amp;_nc_oc=AdoydMvCU6GCBuIJqK0nWRezsFVcLVcUSy2pmWkpD5FFwtGemi1s8Q9GCk79hUW0w5M&amp;_nc_zt=23&amp;_nc_ht=scontent-iad6-1.xx&amp;_nc_gid=k-tx2yJpYWnmi4jA76zxHg&amp;_nc_ss=70289&amp;oh=00_Af8JZBG92F2I7iCmDQrEi7U4ARU0-8MBIrqppaT22V5n_Q&amp;oe=6A3A20D4",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781806610239-3",
    "slug": "top-10-on-disney-in-south-korea-on-june-11-2026-flixpatrol",
    "title": "TOP 10 on Disney+ in South Korea on June 11, 2026 - FlixPatrol",
    "summary": "Disney+ TOP 10 in South Korea on June 11, 2026 ; TOP 10 Overall · Doctor on the Edge, 9 d ; TOP 10 Movies · Hoppers, 7 d ; TOP 10 TV Shows · Doctor on the Edge, 9 d.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "flixpatrol.com",
    "sourceUrl": "https://flixpatrol.com/top10/disney/south-korea/",
    "date": "7 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781806611939-4",
    "slug": "a-hong-kong-court-awarded-dancer-li-kai-yin-also-known-as",
    "title": "A Hong Kong court awarded dancer Li Kai-yin, also known as ...",
    "summary": "A Hong Kong court awarded dancer Li Kai-yin, also known as Mo, HK$6.29 million (US$803,000) in compensation — the maximum allowed under city law — after he ...",
    "category": "trending",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZriRLhj9Ev/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781806614219-5",
    "slug": "hair-turning-grey-funny-real-talk-about-salt-and-pepper",
    "title": "Hair Turning Grey: Funny Real Talk About Salt-and-Pepper ...",
    "summary": "This short clip captures a candid, humorous exchange between friends confronting the moment their hair starts to go grey. The tone is playful, frank, ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@dimpeystudios/video/7651368936008584461",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781806617060-6",
    "slug": "name-and-information-name-teach-you-a-lesson-year-2026",
    "title": "Name & Information Name= Teach You a Lesson Year= 2026 ...",
    "summary": "Korea Release Date: June 5, 2026 Main Cast: Kim Mu-yeol as Na Hwa-jin Lee Sung-min as Choi Gang-seok Jin Ki-joo as Im Han-rim Pyo Ji-hoon (P.O) as Bong Geun- ...",
    "category": "casting",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZnI7ifomAw/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781796408224-1",
    "slug": "south-korean-celebrity-tiktok",
    "title": "South Korean Celebrity | TikTok",
    "summary": "Discover the latest insights on popular South Korean celebrities, their marriages, and top actors captivating fans worldwide. South Korean celebrity ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/south-korean-celebrity",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781796408659-2",
    "slug": "not-sure-what-to-watch-on-netflix-these-days-here-are-5-korean",
    "title": "Not sure what to watch on Netflix these days? Here are 5 Korean ...",
    "summary": "In June 2026, many great new shows are coming to Netflix for K-drama fans. First up is 'Teach You A Lesson', a story about a doctor who is sent to a remote ...",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DZtwWtOmiYX/",
    "date": "10 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781796409036-3",
    "slug": "kim-soo-hyuns-latest-series-release-in-2026-watch-now",
    "title": "KIM SOO HYUN's Latest Series Release in 2026: Watch Now",
    "summary": "Upcoming kdrama 'Show Business' Release date: 2026 Q2 Runtime: 22 episodes Where to Watch: Netflix Cast: Song Hye Kyo Gong Yoo Kim Seol Hyun Cha Seung Won Lee ...",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/735989114114131/posts/1676187650094268/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781796409261-4",
    "slug": "2026-tv-premiere-dates-new-and-returning-series-on-broadcast",
    "title": "2026 TV Premiere Dates: New & Returning Series On Broadcast ...",
    "summary": "Doctor on the Edge (Disney+, Season 1 of South Korean drama series) Ariel: The Little Mermaid (Disney Jr, Season 2) Battle on the Beach (HGTV, Season 5)",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "deadline.com",
    "sourceUrl": "https://deadline.com/feature/2026-tv-premiere-dates-1236391902/",
    "date": "1 day ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781796409446-5",
    "slug": "serving-looks-longing-and-royal-level-drama-perfectcrown",
    "title": "Serving looks, longing, and royal-level drama. #PerfectCrown ...",
    "summary": "Perfect Crown (2026) is a South Korean romantic comedy 230 drama on Disney+ starring IU and Byeon Woo-seok. It follows a chaebol heiress, Seong Huiju, who ...",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZh4xbZuvJB/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781796409698-6",
    "slug": "new-beginnings-youngest-ever-south-korean-election",
    "title": "New beginnings: Youngest-ever South Korean election ...",
    "summary": "New beginnings: Youngest-ever South Korean election candidate to debut as J-pop idol, Le Sserafim's ex-member Kim Ga-ram now an actress · homepage.",
    "category": "trending",
    "author": "Rina Baek",
    "source": "asiaone.com",
    "sourceUrl": "https://www.asiaone.com/entertainment/youngest-south-korean-election-candidate-oh-shinhaeng-jpop-ko1keyz-kpop-lesserafim-kim-garam",
    "date": "6 days ago",
    "image": "https://media.asiaone.com/sites/default/files/styles/article_top_image/public/original_images/Jun2026/260617_oh_shinhaeng_j-pop_ko1keyz_produce_101_kim_garam_actress_weverse.jpg?itok=XBTg03CV",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781795378473-1",
    "slug": "5-must-watch-k-dramas-releasing-in-june-2026-youtube",
    "title": "5 Must watch K-dramas Releasing in June 2026 - YouTube",
    "summary": "Doctor on the Edge (June 1 • Disney+) 01:35 – Teach You a Lesson (June 5 • Netflix) 02:35 – See You at Work Tomorrow! (June. Notes from the Last Row (June 26 • ...",
    "category": "upcoming",
    "author": "Ji Yeon Park",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=o2-WfK8lQ4c",
    "date": "2 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781795379389-2",
    "slug": "teach-you-a-lesson-outperforms-major-korean-dramas-on-netflix",
    "title": "Teach You a Lesson outperforms major Korean dramas on Netflix",
    "summary": "Kim Mu Yeol's new Netflix series “Teach You a Lesson” Release & Streaming: • Premiere Date: June 5, 2026 on Netflix • Episodes: 10 • Streaming: Netflix (Global)",
    "category": "upcoming",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/groups/3453547904961059/posts/4414431118872728/",
    "date": "22 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781795379550-3",
    "slug": "10-perfect-k-dramas-you-should-watch-in-2026-collider",
    "title": "10 Perfect K-Dramas You Should Watch in 2026 - Collider",
    "summary": "Discover the top K-dramas to watch in 2026, featuring new shows that will keep you hooked, from The Scarecrow to We Are All Trying Here.",
    "category": "upcoming",
    "author": "Dana Kim",
    "source": "collider.com",
    "sourceUrl": "https://collider.com/perfect-k-drama-shows-to-watch-2026/",
    "date": "4 days ago",
    "image": "https://static0.colliderimages.com/wordpress/wp-content/uploads/2026/06/the-legend-of-kitchen-soldier1.jpg?w=1600&amp;h=900&amp;fit=crop",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781795379913-4",
    "slug": "gilmore-girls-is-leaving-netflix-us-after-12-years-june-30-2026",
    "title": "'Gilmore Girls' is leaving Netflix US after 12 years (June 30, 2026)",
    "summary": "It's already on Hulu/Disney+ in the US. Gilmore Girls: The Complete Series coming to Blu-ray on May 5 in 28-disc box. Korean SciFi show on Netflix?",
    "category": "upcoming",
    "author": "Hana Cho",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/television/comments/1u6yznl/pour_one_cup_of_coffee_out_gilmore_girls_is/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781795380045-5",
    "slug": "best-korean-drama-to-watch-on-netflix-disney-viki-youtube",
    "title": "Best Korean Drama To Watch on Netflix, Disney+, Viki - YouTube",
    "summary": "Top 10 Best Crime Korean Dramas of 2026 | Best Korean Drama To Watch on Netflix, Disney+, Viki · Comments.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=r7Wb_sOsyV0",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781795380879-6",
    "slug": "1-doctor-on-the-edge-june-1-2-teach-you-a-lesson-instagram",
    "title": "1. Doctor on the Edge - June 1 2. Teach you a Lesson - Instagram",
    "summary": "These are the five dramas releasing this month so what are you most excited to watch? OCR. Upcoming KDramas June 2026 Doctor's on Edge Disney+ ONLY ON NETFLIX ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DZpqrpvFGqc/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781795014631-1",
    "slug": "guys-i-feel-so-bad-for-this-guy-actor-jo-byeong-gyu-he-facebook",
    "title": "Guys, I feel so bad for this guy, Actor Jo Byeong Gyu He ... - Facebook",
    "summary": "KOREA | Jo Byung-gyu has lost his 4 billion KRW defamation lawsuit against a person who accused him for school bullying. The Seoul Central District Court ruled ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100091857426174/posts/guys-i-feel-so-bad-for-this-guy-actor-jo-byeong-gyuhe-was-accused-of-bullying-an/953720791033160/",
    "date": "2 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781795015035-2",
    "slug": "who-was-sanchita-ugale-kumkum-bhagya-and-chhaava",
    "title": "Who Was Sanchita Ugale? Kumkum Bhagya And Chhaava ...",
    "summary": "Television actress and Chhaava star Sanchita Ugale has died at her residence in Maharashtra's Nalasopara, just hours after sharing a cheerful Instagram reel ...",
    "category": "trending",
    "author": "Soo Min Lee",
    "source": "timesofindia.indiatimes.com",
    "sourceUrl": "https://timesofindia.indiatimes.com/videos/etimes/bollywood/who-was-sanchita-ugale-kumkum-bhagya-and-chhaava-actress-dies-by-suicide-at-22/videoshow/131748913.cms",
    "date": "2 days ago",
    "image": "https://static.toiimg.com/thumb/msid-131748913,width-1280,height-720,imgsize-28964,resizemode-6,overlay-toi_sw,pt-32,y_pad-600/photo.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781795015670-3",
    "slug": "batwara-1947-official-teaser-shabana-azmi-sunny-deol",
    "title": "Batwara 1947 | Official Teaser | Shabana Azmi | Sunny Deol ...",
    "summary": "When batwara drew lines between people, he chose courage over fear. Watch #Batwara1947 in cinemas on 14th August. Starring: Sunny Deol, Preity G. Zinta, ...",
    "category": "trending",
    "author": "Dana Kim",
    "source": "bollywoodhungama.com",
    "sourceUrl": "https://www.bollywoodhungama.com/videos/movie-promos/batwara-1947-official-teaser-shabana-azmi-sunny-deol-aamir-khan-productions-14th-aug-2026/",
    "date": "6 hours ago",
    "image": "https://www.bollywoodhungama.com/videos/movie-promos/batwara-1947-official-teaser-shabana-azmi-sunny-deol-aamir-khan-productions-14th-aug-2026",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781795016272-4",
    "slug": "chicken-shop-date-out-friday-zara-larsson",
    "title": "@Chicken Shop Date OUT FRIDAY !! | Zara Larsson",
    "summary": "With notable names like Amelia Dimz and Rose Byrne among those recognized, the anticipation for the ceremony only grows stronger. What thoughts do you have ...",
    "category": "trending",
    "author": "Hana Cho",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@ameliadimz/video/7652409989713251606",
    "date": "22 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781795016807-5",
    "slug": "alpha-official-trailer-alia-bhatt-sharvari-anil-kapoor",
    "title": "Alpha | Official Trailer | Alia Bhatt, Sharvari, Anil Kapoor ...",
    "summary": "You saw the FIRST KILL. Now get ready to witness THE HUNT. Presenting the Official Trailer of “ALPHA” Welcome to the newest chapter of the YRF Spy Universe ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "bollywoodhungama.com",
    "sourceUrl": "https://www.bollywoodhungama.com/videos/movie-promos/alpha-official-trailer-alia-bhatt-sharvari-anil-kapoor-bobby-deol-shiv-rawail-yrf-spy-universe/",
    "date": "1 day ago",
    "image": "https://www.bollywoodhungama.com/videos/movie-promos/alpha-official-trailer-alia-bhatt-sharvari-anil-kapoor-bobby-deol-shiv-rawail-yrf-spy-universe",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781795017031-6",
    "slug": "new-korean-dramas-in-2026-netflix",
    "title": "New Korean Dramas in 2026 Netflix",
    "summary": "Gong Yoo and Song Hye-kyo are set to share the screen in Netflix's highly anticipated historical drama 'Tantara,' officially confirmed for a 2026 release. Cast ...",
    "category": "casting",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/new-korean-dramas-in-2026-netflix",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781791114496-1",
    "slug": "hyeri-speaks-out-on-beauty-standards-facebook",
    "title": "HYERI SPEAKS OUT ON BEAUTY STANDARDS - Facebook",
    "summary": "K-pop star HyunA recently revealed on social media that she has reached 49kg, marking a significant milestone after losing nearly 10kg.",
    "category": "trending",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/100065275819551/posts/hyeri-speaks-out-on-beauty-standards-health-matters-more-than-sizeactress-and-si/1387041406815040/",
    "date": "14 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781791117228-2",
    "slug": "korean-celebrities-tiktok",
    "title": "Korean Celebrities - TikTok",
    "summary": "Discover the charming behavior of Korean celebrities, from Yoona's shine at the awards to analyzing actor personalities. Click for the latest updates!",
    "category": "trending",
    "author": "Soo Min Lee",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/discover/korean-celebrities",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781791119046-3",
    "slug": "5-korean-dramas-releasing-in-june-2026-from-doctor-on",
    "title": "5 Korean Dramas Releasing In June 2026: From Doctor On ...",
    "summary": "Let's take a look! 1. Doctor On The Edge Release Date: June 1, 2026 (Airs every Monday & Tuesday) Cast: Lee Jae-wook, Shin ...",
    "category": "casting",
    "author": "Dana Kim",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/news/ni65862550/?ref_=nm_nwr_2",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781791121054-4",
    "slug": "every-upcoming-k-drama-in-july-2026-and-where-to-watch",
    "title": "every upcoming K-drama in July 2026 and where to watch",
    "summary": "The Husband is a romance-thriller series that premieres on KBS2 on 4 July 2026. South Korean actor Namkoong Min stars alongside Lee Seol and Kim Dae-myung. Kang ...",
    "category": "casting",
    "author": "Hana Cho",
    "source": "legit.ng",
    "sourceUrl": "https://www.legit.ng/entertainment/tv-shows/1713237-park-eun-bin-seo-hyun-jin-upcoming-k-drama-july-watch/",
    "date": "6 days ago",
    "image": "https://cdn.legit.ng/images/1200x675/6f16f326963a46a1.jpeg?v=1",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781791123076-5",
    "slug": "upcoming-k-dramas-to-watch-in-july-2026",
    "title": "Upcoming K-dramas to Watch in July 2026",
    "summary": "July 2026 has K-dramas from dark fantasy to Lee Dong-wook and Ahn Bo-hyun returning with sequels. Here are all the details from release date to plot:",
    "category": "casting",
    "author": "Mia Kwon",
    "source": "thereviewgeek.com",
    "sourceUrl": "https://www.thereviewgeek.com/upcoming-kdramas-july2026/",
    "date": "7 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781791123187-6",
    "slug": "anne-curtis-fyang-smith-and-kim-chiu-among-seoul",
    "title": "Anne Curtis, Fyang Smith, and Kim Chiu Among Seoul ...",
    "summary": "Filipino talent continues to shine on the international stage, with 23 local stars securing nominations at the prestigious 2026 Seoul International Drama ...",
    "category": "casting",
    "author": "Rina Baek",
    "source": "metro.style",
    "sourceUrl": "https://metro.style/people/2026/6/15/anne-curtis-fyang-smith-kim-chiu-among-seoul-drama-awards-2026-nominees-here-s-how-you-can-vote-1846",
    "date": "3 days ago",
    "image": "https://od2-image-api.abs-cbn.com/prod/20260615110612/7cf14663638f09b8bace79a5ab5dac561939a563f929b3dfed93eb4072ce653f.png?w=1200&h=800",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781788706698-1",
    "slug": "oh-jung-se-wikipedia",
    "title": "Oh Jung-se - Wikipedia",
    "summary": "Oh Jung-se (Korean: 오정세 ; born February 26, 1977) is a South Korean actor. He is best known for his lead roles in the television series It's Okay to Not ...",
    "category": "gossip",
    "author": "Ji Yeon Park",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Oh_Jung-se",
    "date": "5 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/05/Oh_Jung-se_in_November_2024.png",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781788708352-2",
    "slug": "the-devastating-passing-of-former-child-actress-kim-saeron-has-sent",
    "title": "The devastating passing of former child actress Kim Saeron has sent ...",
    "summary": "Kim Sae-ron, a well-known South Korean actress, sadly passed away on February 16, 2025, at the age of 24. there were no signs of foul play. serious allegations ...",
    "category": "gossip",
    "author": "Soo Min Lee",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZd2lD3yVCn/",
    "date": "7 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781788709866-3",
    "slug": "korea-joongang-daily-korean-news-in-english",
    "title": "Korea JoongAng Daily | Korean news in English",
    "summary": "Raft and relaxation · Firefighters spring into action · Actor Lee Joo-been reveals her ID photo was exploited for multiple criminal scams · Korea · Ex-chief of ...",
    "category": "gossip",
    "author": "Dana Kim",
    "source": "koreajoongangdaily.com",
    "sourceUrl": "https://www.koreajoongangdaily.com/",
    "date": "6 days ago",
    "image": "https://image.koreajoongangdaily.com/12626953.webp?width=1200&height=630",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781788711620-4",
    "slug": "the-hollywood-reporter-movie-news-tv-news-awards-news",
    "title": "The Hollywood Reporter – Movie news, TV news, awards news ...",
    "summary": "Movie news, TV news, awards news, lifestyle news, business news and more from The Hollywood Reporter.",
    "category": "gossip",
    "author": "Hana Cho",
    "source": "hollywoodreporter.com",
    "sourceUrl": "https://www.hollywoodreporter.com/",
    "date": "8 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "gossip",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781788713062-5",
    "slug": "every-k-drama-coming-to-netflix-viki-and-more-in-may-2026",
    "title": "Every K-Drama Coming to Netflix, Viki, and More in May 2026",
    "summary": "- *Tastefully Yours*: premiering on Netflix on May 12 1. *Nine Puzzles*: A psychological thriller premiering on Disney+ on May 21 1. Netflix, Disney+, and JTBC.",
    "category": "upcoming",
    "author": "Mia Kwon",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/adultswholovecartoons/posts/every-k-drama-coming-to-netflix-viki-and-more-in-may-2026-read-more-/1469028958604120/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781788713107-6",
    "slug": "korean-drama-perfect-crown-heading-to-disney-in-2026-imdb",
    "title": "Korean Drama 'Perfect Crown' Heading to Disney+ in 2026 ... - IMDb",
    "summary": "Disney+ revealed that the much-talked about Mbc drama Perfect Crown, starring the in-demand pair of Iu and Byeon Woo-seok, will hit the streamer in 2026 for ...",
    "category": "upcoming",
    "author": "Rina Baek",
    "source": "imdb.com",
    "sourceUrl": "https://www.imdb.com/es/news/ni65570282/",
    "date": "19 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "upcoming",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781788138776-1",
    "slug": "a-bold-new-chapter-former-le-sserafim-member-kim-ga-ram",
    "title": "\"A Bold New Chapter: Former Le Sserafim Member Kim Ga-ram ...",
    "summary": "\"A Bold New Chapter: Former Le Sserafim Member Kim Ga-ram Signs Exclusive Acting Contract.\" Four years after vanishing from the K-pop spotlight, one of the ...",
    "category": "trending",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KoreadailyUS/posts/a-bold-new-chapter-former-le-sserafim-member-kim-ga-ram-signs-exclusive-acting-c/1332611182294600/",
    "date": "12 hours ago",
    "image": "https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?w=800&q=80",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781788140915-2",
    "slug": "10-famous-korean-stars-and-their-expensive-hobbies",
    "title": "10 FAMOUS KOREAN STARS and THEIR EXPENSIVE HOBBIES ...",
    "summary": "IU (Lee Ji-Eun) – $25 Million IU is considered one of the most popular K-pop stars in Korea. She debuted at the young age of 15 as a singer- songwriter. IU ...",
    "category": "trending",
    "author": "Soo Min Lee",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/chingunatics/posts/10-famous-korean-stars-and-their-expensive-hobbies-fblifestyle-koreanstars/1038468598957586/",
    "date": "3 days ago",
    "image": "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=800&q=80",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781788143356-3",
    "slug": "song-hye-kyo-continues-to-define-elegance-talent",
    "title": "SONG HYE KYO CONTINUES TO DEFINE ELEGANCE, TALENT ...",
    "summary": "Beyond acting, SONG HYE KYO is a global fashion and beauty icon. Whether attending international fashion events, appearing in luxury campaigns, gracing magazine ...",
    "category": "trending",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DZqCWMtyqvI/?hl=fa",
    "date": "2 days ago",
    "image": "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?w=800&q=80",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781788145830-4",
    "slug": "taught-us-a-lesson-in-aura-farming-teach-you-a-lesson-kim-mu-yeol-kdrama-introdu",
    "title": "Taught us a lesson in aura farming. : Teach You a Lesson [Kim Mu-yeol, KDrama, Introduction, Aura, Simp]",
    "summary": "Release Date: June 5, 2026. Main Cast: Kim Mu-yeol as Na Hwa-jin. Lee Sung-min as Choi Gang-seok. Jin Ki-joo ...",
    "category": "casting",
    "author": "Hana Cho",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZrbjl_DLv8/",
    "date": "4 hours ago",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781788149039-5",
    "slug": "never-ending-summer",
    "title": "Never-Ending Summer",
    "summary": ": \"Never-Ending Summer\" is a romance drama series starring Bao Shang'en (\"Whispers of Fate\") and Daniel Zhou (\"A Moment but Forever\"), along with Zhao Yingbo, ...",
    "category": "casting",
    "author": "Mia Kwon",
    "source": "iq.com",
    "sourceUrl": "https://www.iq.com/album/never-ending-summer-2026-14mg4loc341?lang=en_us",
    "date": "2 days ago",
    "image": "https://pic6.iqiyipic.com/image/20260616/3c/ea/a_100838730_m_601_en_1080_608.jpg",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781788152868-6",
    "slug": "netflix-the-east-palace-official-teaser-premieres-july-17-rkdrama",
    "title": "Netflix 'The East Palace' Official Teaser (Premieres July 17) : r/KDRAMA",
    "summary": "Cho Seungwoo, Roh Yoonseo, and Nam Joohyuk's upcoming Horror drama \"The East Palace\" is scheduled for release on Netflix on July 17th.",
    "category": "casting",
    "author": "Rina Baek",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/KDRAMA/comments/1u8qyjr/netflix_the_east_palace_official_teaser_premieres/",
    "date": "13 hours ago",
    "image": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781787694308-1",
    "slug": "oh-shin-haeng-shifts-from-politics-to-pop-facebook",
    "title": "Oh Shin-haeng shifts from politics to pop. - Facebook",
    "summary": "Jung Yong-hwa of CNBlue: from rocking busker in Japan to multitalented bandleader taking on K-pop in Korea Jung has spent 10 years in the music industry, ...",
    "category": "trending",
    "author": "Ji Yeon Park",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/malaymaildotcom/posts/oh-shin-haeng-shifts-from-politics-to-pop/1453649146799435/",
    "date": "13 hours ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/K-pop_Music_Fest_2013_in_Sydney_%2810236993453%29.jpg/640px-K-pop_Music_Fest_2013_in_Sydney_%2810236993453%29.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781787696915-2",
    "slug": "why-do-so-many-korean-actresses-get-plastic-surgery-even-though",
    "title": "Why do so many Korean actresses get plastic surgery even though ...",
    "summary": "This is Seorina. She starred in the <b>popular K</b>-drama Business Proposal. Her chin looks slimmer and longer, and her veneers are noticeable too. KPop idols ...",
    "category": "trending",
    "author": "Soo Min Lee",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1u7f2vg/why_do_so_many_korean_actresses_get_plastic/",
    "date": "2 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Seoul_Skyline_%28cropped%29.jpg/640px-Seoul_Skyline_%28cropped%29.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781787699143-3",
    "slug": "global-statistics-on-instagram-from-k-drama-stars-to-k-pop",
    "title": "Global Statistics on Instagram: \" From K-drama stars to K-pop ...",
    "summary": "From Lee Min-ho and Kim Soo-hyun to Gong Yoo and Ma Dong-seok, these stars have helped shape the worldwide Korean Wave (Hallyu). ✨ Who is your favorite South ...",
    "category": "trending",
    "author": "Dana Kim",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZew8NBSZbC/",
    "date": "6 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Korean_Drama_-_My_Love_from_the_Star_poster.jpg/427px-Korean_Drama_-_My_Love_from_the_Star_poster.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781787701133-4",
    "slug": "korean-celebrity-crushes-videos-snapchat",
    "title": "Korean Celebrity Crushes Videos - Snapchat",
    "summary": "This quick-cut video reveals a list of popular Korean actors and which fellow celebrities they have publicly admitted to having a crush on.",
    "category": "trending",
    "author": "Hana Cho",
    "source": "snapchat.com",
    "sourceUrl": "https://www.snapchat.com/topic/korean-celebrity-crushes",
    "date": "1 day ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Seoul_at_night.jpg/640px-Seoul_at_night.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781787702757-5",
    "slug": "lee-hye-ri-wikipedia",
    "title": "Lee Hye-ri - Wikipedia",
    "summary": "Lee Hye-ri (Korean: 이혜리 ; born June 9, 1994), better known mononymously as Hyeri, is a South Korean actress, singer, and television personality.",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "en.wikipedia.org",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lee_Hye-ri",
    "date": "4 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Hyeri_in_July_2025.png",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781787702820-6",
    "slug": "positively-yours-2026-full-cast-and-crew",
    "title": "Positively Yours (2026) Full Cast & Crew",
    "summary": "Zhang Linghe and Tian Xiwei are bringing an exciting lineup of Chinese dramas Chae Won Bin, Kang Hoon and more confirmed for new historical K-drama News",
    "category": "casting",
    "author": "Rina Baek",
    "source": "mydramalist.com",
    "sourceUrl": "https://mydramalist.com/794566-positively-yours/cast",
    "date": "13 hours ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Flag_of_South_Korea.svg/640px-Flag_of_South_Korea.svg.png",
    "tags": [
      "casting",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781786850654-1",
    "slug": "kim-ji-won-is-a-south-korean-actress-she-entered-the",
    "title": "Kim Ji Won is a South Korean actress. She entered the ...",
    "summary": "Kim Ji Won is a South Korean actress. She entered the entertainment industry in 2010 through commercials, earning recognition as the “Oran C Girl” and ...",
    "category": "trending",
    "author": "Ji Yeon Park",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZmyD9VypI6/",
    "date": "3 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/K-pop_Music_Fest_2013_in_Sydney_%2810236993453%29.jpg/640px-K-pop_Music_Fest_2013_in_Sydney_%2810236993453%29.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781786852962-2",
    "slug": "do-celebrities-get-special-treatment-public-outrage-over",
    "title": "\"Do celebrities get special treatment?\"… Public outrage over ...",
    "summary": "[앵커] 그룹 아이브의 멤버 장원영 씨가 마스크를 살짝 내리며 공항 신분 확인 절차에 응한 영상이 연예인 특혜로 논란이 번졌습니다. 한국공항공사는 앞으로 여객 ...",
    "category": "trending",
    "author": "Soo Min Lee",
    "source": "youtube.com",
    "sourceUrl": "https://www.youtube.com/watch?v=rIvm9b20eso",
    "date": "1 day ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Seoul_Skyline_%28cropped%29.jpg/640px-Seoul_Skyline_%28cropped%29.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781786855318-3",
    "slug": "seoyeon-doing-whatever-it-takes-to-win-rtriples",
    "title": "Seoyeon doing whatever it takes to win : r/triples",
    "summary": "Shades of the infamous Mina Sue-Seungil-Sunghun attempt at this game from Singles Inferno 5 (NSFWish for beachwear). Everyone is having a good time except ...",
    "category": "trending",
    "author": "Dana Kim",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/triples/comments/1u46od8/seoyeon_doing_whatever_it_takes_to_win/",
    "date": "5 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Korean_Drama_-_My_Love_from_the_Star_poster.jpg/427px-Korean_Drama_-_My_Love_from_the_Star_poster.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": true
  },
  {
    "id": "live-1781786857536-4",
    "slug": "david-beckham-gets-hollywood-walk-of-fame-star-tom",
    "title": "David Beckham gets Hollywood Walk of Fame star; Tom ...",
    "summary": "David Beckham gets Hollywood Walk of Fame star; Tom Cruise's tribute leaves fans emotional. TOI.in / Jun 13, 2026, 02:28PM IST.",
    "category": "trending",
    "author": "Hana Cho",
    "source": "timesofindia.indiatimes.com",
    "sourceUrl": "https://timesofindia.indiatimes.com/videos/etimes/bollywood/david-beckham-gets-hollywood-walk-of-fame-star-tom-cruises-tribute-leaves-fans-emotional/videoshow/131700973.cms",
    "date": "5 days ago",
    "image": "https://static.toiimg.com/thumb/msid-131700973,width-1280,height-720,imgsize-28964,resizemode-6,overlay-toi_sw,pt-32,y_pad-600/photo.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781786859993-5",
    "slug": "never-seen-this-man-so-happy-kevinlove-lilkev-kevin",
    "title": "Never seen this man so happy 😂😂 #kevinlove #lilkev @Kevin ...",
    "summary": "Kevin Crawford's song 'Love You're So Beautiful' is an emotional celebration of beauty and admiration. The lyrics express a deep longing and appreciation, with ...",
    "category": "trending",
    "author": "Mia Kwon",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@richardajefferson/video/7652401749008944415",
    "date": "20 hours ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Lotte_World_Tower_and_Mall_from_the_Seokchon_Lake_%2820190717%29.jpg/640px-Lotte_World_Tower_and_Mall_from_the_Seokchon_Lake_%2820190717%29.jpg",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781786862218-6",
    "slug": "pov-they-judge-you-because-they-could-never-there-are",
    "title": "POV: they judge you because they could never 💅🏼 There are ...",
    "summary": "POV: they judge you because they could never There are still good people out there @KATSEYE @ILLIT @LE SSERAFIM #trending #katseye #illit #lesserafim.",
    "category": "trending",
    "author": "Rina Baek",
    "source": "tiktok.com",
    "sourceUrl": "https://www.tiktok.com/@paco_rayane/video/7651261591056354592",
    "date": "3 days ago",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Flag_of_South_Korea.svg/640px-Flag_of_South_Korea.svg.png",
    "tags": [
      "trending",
      "korean-entertainment"
    ],
    "hot": false
  },
  {
    "id": "live-1781785349265-1",
    "slug": "the-anomalies-in-kbiz-wherein-these-2-korean-stars-who",
    "title": "The Anomalies in Kbiz, wherein these 2 KOREAN STARS who ...",
    "summary": "One Bin is considered as one of the most selective actors in the Korean entertainment industry. His last movie was actually from 2010 and this was also his last ...",
    "category": "trending",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/chingunatics/videos/the-anomalies-in-kbiz-wherein-these-2-korean-stars-who-never-take-new-works-yet-/2026230604650414/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "auto",
      "live",
      "trending"
    ],
    "hot": true
  },
  {
    "id": "live-1781785352128-2",
    "slug": "the-famous-south-korean-actors-facebook",
    "title": "The famous South Korean Actors - Facebook",
    "summary": "Kim Soo-hyun Acclaimed for his roles in 'My Love from the Star,' 'Moon Embracing the Sun,' and 'It's Okay to Not Be Okay.' 9. Lee Joon-gi Known for 'Moon Lovers ...",
    "category": "trending",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/bird.han.488458/posts/the-famous-south-korean-actors-/1039038132104908/",
    "date": "11 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "auto",
      "live",
      "trending"
    ],
    "hot": true
  },
  {
    "id": "live-1781785355092-3",
    "slug": "korean-pop-star-jeon-somi-tells-daniel-dae-kim-how-she-turned",
    "title": "Korean pop star Jeon Somi tells Daniel Dae Kim how she turned ...",
    "summary": "Korean pop star Jeon Somi tells Daniel Dae Kim how she turned being bullied as a teenager into a strength. K-Everything streams in the U.S. on the CNN app ...",
    "category": "trending",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZs4jDBjfhv/",
    "date": "15 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "auto",
      "live",
      "trending"
    ],
    "hot": true
  },
  {
    "id": "live-1781785357752-4",
    "slug": "congratulations-to-the-family-four-years-after-their",
    "title": "CONGRATULATIONS TO THE FAMILY Four years after their ...",
    "summary": "Four years after their wedding, actor Namkoong Min and Jin Ah Reum are expanding their family. According to an official statement from 935 Entertainment on June ...",
    "category": "trending",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/p/DZtqWaiPiWZ/",
    "date": "8 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "auto",
      "live",
      "trending"
    ],
    "hot": false
  },
  {
    "id": "live-1781785359864-5",
    "slug": "7-famous-korean-stars-whose-career-was-saved",
    "title": "7 FAMOUS KOREAN STARS WHOSE CAREER WAS SAVED ...",
    "summary": "#SonYeJin - a renowned south korean actress known for her roles in dramas like, \" Personal Taste\", \"A moment to remember\", \"Something in the rain\", and Crash ...",
    "category": "trending",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/chingunatics/posts/7-famous-korean-stars-whose-career-was-saved-because-of-this-role-koreanstars-fb/1038503075620805/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "auto",
      "live",
      "trending"
    ],
    "hot": false
  },
  {
    "id": "live-1781785363605-6",
    "slug": "the-5-most-respected-celebrities-in-korea-fame-is-one-instagram",
    "title": "The 5 Most Respected Celebrities in Korea Fame is one ... - Instagram",
    "summary": "One of Korea's biggest solo artists and actresses, admired for her talent and frequent donations. Third, Faker. The legendary mid-laner of T1. A six-time world ...",
    "category": "trending",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZmxPFRgeNv/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "auto",
      "live",
      "trending"
    ],
    "hot": false
  },
  {
    "id": "live-1781785213863-1",
    "slug": "soompi-latest-k-pop-k-drama-korean-entertainment-news-2024",
    "title": "Soompi: Latest K-Pop, K-Drama, Korean Entertainment News (2024)",
    "summary": "Uncover breaking K-pop news, BTS updates, exclusive Korean celebrity ... 'My Royal Nemesis' Actress Hong Yi Seol Denies Dating Rumors With Heo Nam Jun.",
    "category": "gossip",
    "source": "soompi.com",
    "sourceUrl": "https://www.soompi.com/",
    "date": "5 hours ago",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "auto",
      "live",
      "gossip"
    ],
    "hot": true
  },
  {
    "id": "live-1781785216717-2",
    "slug": "modelactress-hong-yiseol-who-played-heo-namjuns-secretary-in",
    "title": "Model‑actress Hong Yi‑seol, who played Heo Nam‑jun's secretary in ...",
    "summary": "Hong Yi‑seol emphasized that both the dating claims and drama‑related gossip currently spreading online are false, asking fans to stop fueling baseless stories.",
    "category": "gossip",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/kdramaloveph/posts/modelactress-hong-yiseol-who-played-heo-namjuns-secretary-in-my-royal-nemesis-ha/975600218574308/",
    "date": "4 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "auto",
      "live",
      "gossip"
    ],
    "hot": true
  },
  {
    "id": "live-1781785218883-3",
    "slug": "weekly-headlines-top-5-bts-v-breaks-silence-jangkeunsuk",
    "title": "Weekly Headlines Top 5: #BTS V breaks silence, #JangKeunSuk ...",
    "summary": "'The Glory' star Cha Joo Young is facing criticism after sharing social media posts that appeared to show her riding in the back seat of a moving vehicle ...",
    "category": "gossip",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZhByX5lOtv/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "auto",
      "live",
      "gossip"
    ],
    "hot": true
  },
  {
    "id": "live-1781785221091-4",
    "slug": "kim-soo-hyuns-comeback-is-closer-than-ever-public-sentiment-has",
    "title": "Kim Soo-hyun's comeback is closer than ever. Public sentiment has ...",
    "summary": "Kim Soo-hyun's comeback is closer than ever. Public sentiment has shifted significantly following Kim Se-ui's arrest and the ongoing investigations into...",
    "category": "gossip",
    "source": "facebook.com",
    "sourceUrl": "https://www.facebook.com/KimSooHyunShiPhilippines/posts/kim-soo-hyuns-comeback-is-closer-than-everpublic-sentiment-has-shifted-significa/1609851490805107/",
    "date": "2 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/a78d07243519.jpg",
    "tags": [
      "auto",
      "live",
      "gossip"
    ],
    "hot": false
  },
  {
    "id": "live-1781785223014-5",
    "slug": "prosecution-seeks-3-year-prison-sentence-for-investigator-who",
    "title": "Prosecution seeks 3-year prison sentence for investigator who ...",
    "summary": "'A' was indicted for allegedly passing internal police investigative information regarding drug-related suspicions involving Lee Sun Kyun to a local newspaper ...",
    "category": "gossip",
    "source": "reddit.com",
    "sourceUrl": "https://www.reddit.com/r/kdramas/comments/1u4ngxx/prosecution_seeks_3year_prison_sentence_for/",
    "date": "5 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "auto",
      "live",
      "gossip"
    ],
    "hot": false
  },
  {
    "id": "live-1781785225149-6",
    "slug": "mokshiri-instagram",
    "title": "mok.shiri - Instagram",
    "summary": "Actor Kim Soo-hyun has been officially cleared of all allegations claiming he dated late actress Kim Sae-ron while she was a minor, following a comprehensive ...",
    "category": "gossip",
    "source": "instagram.com",
    "sourceUrl": "https://www.instagram.com/reel/DZmNVQ9ANfF/",
    "date": "3 days ago",
    "image": "https://sfile.chatglm.cn/images-ppt/381738f62ea9.jpeg",
    "tags": [
      "auto",
      "live",
      "gossip"
    ],
    "hot": false
  },
  {
    "id": "n1",
    "title": "Kim Soo-hyun Returns to Work with Fashion Brand Tie-Up After Dating Controversy",
    "summary": "South Korean star Kim Soo-hyun is officially resuming activities, signing a new deal with a global fashion house after months out of the spotlight. The move comes after police concluded their investigation into rumors linking him to the late actress Kim Sae-ron, finding that a YouTuber had used AI to fabricate the damaging evidence. Industry watchers say the comeback marks one of the fastest scandal recoveries in recent K-entertainment history.",
    "category": "gossip",
    "source": "The Straits Times",
    "sourceUrl": "https://www.straitstimes.com/life/entertainment/s-korean-star-kim-soo-hyun-returns-to-work-with-fashion-brand-tie-up-aft",
    "date": "2026-06-09",
    "image": "https://static1.straitstimes.com.sg/s3fs-public/articles/2025/06/05/ST-bg.jpg",
    "tags": [
      "Kim Soo-hyun",
      "comeback",
      "fashion",
      "scandal"
    ],
    "hot": true
  },
  {
    "id": "n2",
    "title": "AI Was Used to Fake Evidence That Nearly Ended Kim Soo-hyun's Career, Say Police",
    "summary": "South Korean police are seeking an arrest warrant for a YouTuber who allegedly fabricated evidence to defame actor Kim Soo-hyun. Investigators confirmed that the recordings and chat logs used to accuse the star of dating the late actress Kim Sae-ron while she was a minor were generated or altered using AI tools. The case is now being cited as a landmark for AI-driven celebrity defamation.",
    "category": "gossip",
    "source": "BBC News",
    "sourceUrl": "https://www.bbc.com/news/articles/c0r2j18k2vxo",
    "date": "2026-06-05",
    "image": "https://ichef.bbci.co.uk/news/1024/branded_news/e6ec/live/37559f30-55f6-11f1-89a3-d1f559421220.jpg",
    "tags": [
      "Kim Soo-hyun",
      "AI",
      "defamation",
      "police"
    ],
    "hot": true
  },
  {
    "id": "n3",
    "title": "Kim Soo-hyun Civil Lawsuit Resumes as 10 Billion Won Claims Return to Court",
    "summary": "A civil damages suit seeking 10 billion won against actor Kim Soo-hyun resumed in a Seoul court this week, according to a Star News report dated June 5. The plaintiff alleges breach of contract tied to endorsements paused during the scandal. Legal experts expect the case to set precedent for how brands handle talent contracts during public controversies.",
    "category": "gossip",
    "source": "Star News (via Instagram)",
    "sourceUrl": "https://www.instagram.com/reel/DZdqInYz5UN",
    "date": "2026-06-12",
    "image": "https://sfile.chatglm.cn/images-ppt/fd4c601b5fe6.jpg",
    "tags": [
      "Kim Soo-hyun",
      "lawsuit",
      "court",
      "endorsement"
    ]
  },
  {
    "id": "n4",
    "title": "'My Royal Nemesis' Actress Hong Yi-seol Denies Dating Rumors With Heo Nam-jun",
    "summary": "Rising star Hong Yi-seol has firmly denied dating rumors involving co-star Heo Nam-jun, calling the speculation 'a misunderstanding between close colleagues.' The duo, who play adversaries-turned-lovers in tvN's hit period drama 'My Royal Nemesis,' have been the subject of intense fan speculation after behind-the-scenes photos leaked online.",
    "category": "trending",
    "source": "Soompi",
    "sourceUrl": "https://www.soompi.com",
    "date": "2026-06-15",
    "image": "https://sfile.chatglm.cn/images-ppt/4b718e6f12d7.jpg",
    "tags": [
      "Hong Yi-seol",
      "Heo Nam-jun",
      "My Royal Nemesis",
      "dating rumor"
    ],
    "hot": true
  },
  {
    "id": "n5",
    "title": "June 2026 K-Drama Lineup: Netflix, Disney+, and Prime Video Offer Diverse Premieres",
    "summary": "Forbes reports that June 2026 brings a quieter but varied slate of new K-drama premieres across the three major streamers. Highlights include 'Doctor On The Edge' (ENA/Disney+, June 1), 'Teach You A Lesson' (Netflix, June 5), 'Agent Kim Reactivated' (SBS/Netflix, June 27), and 'See You At Work Tomorrow!' The diversity spans medical thriller, rom-com, action, and workplace drama.",
    "category": "upcoming",
    "source": "Forbes",
    "sourceUrl": "https://www.forbes.com/sites/hannahabraham/2026/06/04/7-kdramas-to-watch-in-june-2026-netflix-disney-plus-and-prime-vide",
    "date": "2026-06-04",
    "image": "https://sfile.chatglm.cn/images-ppt/9be0638b46b2.jpg",
    "tags": [
      "June 2026",
      "Netflix",
      "Disney+",
      "Prime Video",
      "lineup"
    ],
    "hot": true
  },
  {
    "id": "n6",
    "title": "Delusion — Suzy & Kim Seon-ho Lead 2026's Most-Anticipated Fantasy Mystery",
    "summary": "Set in 1930s Korea, 'Delusion' follows painter Yun I-ho (Kim Seon-ho) who is commissioned to paint the portrait of a mysterious woman (Suzy) — only to discover she may not be human. The series is adapted from a popular Naver webtoon and is being positioned as one of the most-anticipated K-dramas of 2026 by international fan communities.",
    "category": "upcoming",
    "source": "Facebook (Hyeong2023)",
    "sourceUrl": "https://www.facebook.com/hyeong2023.kd/posts/the-wait-is-finally-over-presenting-the-much-awaited-2026-k-drama-lineup-/8",
    "date": "2026-05-28",
    "image": "https://sfile.chatglm.cn/images-ppt/9753f73fb4bf.jpeg",
    "tags": [
      "Suzy",
      "Kim Seon-ho",
      "Delusion",
      "fantasy",
      "mystery"
    ],
    "hot": true
  },
  {
    "id": "n7",
    "title": "Perfect Crown — IU & Byeon Woo-seok to Star in Disney+ Modern-Monarchy Romance",
    "summary": "Disney+ has confirmed 'Perfect Crown' for a March 2026 premiere, starring IU and Byeon Woo-seok alongside Gong Seung-yeon. Set in a modern Korea under a constitutional monarchy, the series follows a chaebol heiress and a crown prince whose public rivalry masks a deeper connection. Production is helmed by the team behind 'Queen of Tears.'",
    "category": "casting",
    "source": "IMDb",
    "sourceUrl": "https://www.imdb.com/title/tt39333617",
    "date": "2026-03-15",
    "image": "https://sfile.chatglm.cn/images-ppt/872e9713158b.jpeg",
    "tags": [
      "IU",
      "Byeon Woo-seok",
      "Perfect Crown",
      "Disney+",
      "romance"
    ],
    "hot": true
  },
  {
    "id": "n8",
    "title": "Disney+ Unveils 2026 K-Drama Slate — A Shop for Killers S2, Battle of the Fates, Bloody Flower",
    "summary": "Disney+ Singapore has officially revealed its 2026 Korean slate: 'A Shop for Killers Season 2,' 'Battle of the Fates,' 'Bloody Flower' (Ryeoun & Keum Sae-rok), 'In Your Radiant Season' (Lee Sung-kyung & Chae Jong-hyeop), and 'Portraits of Delusion.' The lineup signals Disney+'s continued heavy investment in K-content for APAC audiences.",
    "category": "upcoming",
    "source": "Disney+ Singapore",
    "sourceUrl": "https://www.disneyplus.com/en-sg/explore/articles/disney-plus-announces-new-korean-series-slate-for-2026",
    "date": "2026-02-20",
    "image": "https://sfile.chatglm.cn/images-ppt/6f7c0678c6c8.jpg",
    "tags": [
      "Disney+",
      "2026 slate",
      "A Shop for Killers",
      "Bloody Flower"
    ]
  },
  {
    "id": "n9",
    "title": "Netflix 2026 K-Drama Lineup: The Art of Sarah, All of Us Are Dead S2, Yumi's Cells Return",
    "summary": "Netflix has teased a packed 2026 K-drama slate including 'The Art of Sarah' (Feb 13, starring Shin Hye-sun as a luxury-brand regional CEO), a long-awaited return of 'All of Us Are Dead,' new seasons of 'Yumi's Cells,' and 'A Shop for Queen.' The Reddit KDRAMA community response has been overwhelmingly positive.",
    "category": "upcoming",
    "source": "Reddit r/KDRAMA",
    "sourceUrl": "https://www.reddit.com/r/KDRAMA/comments/1qii687/netflix_2026_drama_lineup_teaser",
    "date": "2026-01-30",
    "image": "https://sfile.chatglm.cn/images-ppt/e0889b4a1796.jpg",
    "tags": [
      "Netflix",
      "2026 slate",
      "All of Us Are Dead",
      "Yumi's Cells"
    ]
  },
  {
    "id": "n10",
    "title": "Korean-American Actor Greta Lee Joins 'Toy Story 5' as Villain",
    "summary": "Korean-American actor Greta Lee, celebrated for her turns in 'Past Lives' and 'The Morning Show,' has been cast as the antagonist in Pixar's upcoming 'Toy Story 5.' Lee reflected on the role in an SBS Star interview, calling it 'a surreal full-circle moment' after growing up watching the franchise. The casting is being hailed as a milestone for Asian representation in Hollywood animation.",
    "category": "trending",
    "source": "SBS Star",
    "sourceUrl": "https://sbsstar.net",
    "date": "2026-06-10",
    "image": "https://sfile.chatglm.cn/images-ppt/0ba5c3374361.jpg",
    "tags": [
      "Greta Lee",
      "Toy Story 5",
      "Pixar",
      "Hollywood"
    ]
  },
  {
    "id": "n11",
    "title": "Rare Bae Yong-joon Sighting Revives Interest in Korea's Most Reclusive Celebrity",
    "summary": "A rare public appearance by 'Winter Sonata' legend Bae Yong-joon has reignited fascination with the reclusive star. Photos shared on social media show the actor at a private art event in Seoul. The Korea Times notes that Bae has largely stayed out of the spotlight since pivoting to business ventures nearly a decade ago.",
    "category": "trending",
    "source": "The Korea Times",
    "sourceUrl": "https://www.koreatimes.co.kr/entertainment",
    "date": "2026-06-13",
    "image": "https://sfile.chatglm.cn/images-ppt/0cbd0a3ee8b8.jpg",
    "tags": [
      "Bae Yong-joon",
      "Winter Sonata",
      "rare sighting"
    ]
  },
  {
    "id": "n12",
    "title": "5 of the Best New K-Dramas to Watch in June 2026 — Doctor on the Edge, Teach You a Lesson & More",
    "summary": "SCMP's critics pick the five standout new K-dramas of June 2026: 'Doctor on the Edge' (medical thriller), 'Teach You a Lesson' (Netflix dark comedy), 'See You at Work Tomorrow!' (workplace slice-of-life), 'Agent Kim Reactivated' (action comedy), and 'Notes from the Last Row' (coming-of-age). Each is rated on story, cast chemistry, and bingeability.",
    "category": "upcoming",
    "source": "South China Morning Post",
    "sourceUrl": "https://www.scmp.com/lifestyle/k-drama/k-drama/article/3355164/5-best-new-k-dramas-watch-june-2026-including-see-you-wor",
    "date": "2026-06-01",
    "image": "https://sfile.chatglm.cn/images-ppt/634893b016ce.jpg",
    "tags": [
      "June 2026",
      "best K-dramas",
      "SCMP",
      "picks"
    ]
  },
  {
    "id": "n13",
    "title": "Climax, Reverse, Goldland — Anticipated K-Dramas Set for Q1–Q2 2026 Premiere",
    "summary": "According to fan tracker NoSleep4Dramas, the most-anticipated early 2026 premieres include 'Climax' (March 16, Ju Ji-hoon), 'Reverse' (March, Seo Ji-hye), 'Goldland' (April, Park Bo-young, Hulu/Disney+), and 'Scarecrow.' The list reflects strong demand across thriller, melodrama, and fantasy genres.",
    "category": "upcoming",
    "source": "NoSleep4Dramas",
    "sourceUrl": "https://nosleep4dramas.com/2026/01/28/anticipated-kdramas-of-2026",
    "date": "2026-01-28",
    "image": "https://i0.wp.com/nosleep4dramas.com/wp-content/uploads/2026/05/7a553b_d9ebce015721498d8a16004a93fe2d1amv2-1.jpg?fit=828%2C1172&#038;ssl=1",
    "tags": [
      "Climax",
      "Reverse",
      "Goldland",
      "Ju Ji-hoon",
      "Park Bo-young"
    ]
  },
  {
    "id": "n14",
    "title": "TIME Magazine Names Most Anticipated K-Dramas of 2026 — Including All of Us Are Dead Return",
    "summary": "TIME Magazine's annual preview spotlights 2026's most anticipated Korean dramas, including the long-awaited return of Netflix's youth zombie hit 'All of Us Are Dead,' new seasons of 'Yumi's Cells' and 'A Shop for Killers,' and the period epic 'Siren's Kiss.' The feature credits global streamers for sustaining K-content's international momentum.",
    "category": "upcoming",
    "source": "TIME",
    "sourceUrl": "https://time.com/7345886/korean-dramas-2026",
    "date": "2026-02-10",
    "image": "https://static.time.com/v3/assets/bltea6093859af6183b/blt4d3390e85e9c469b/6998ccda66d4e3adeacbd29e/kdrama-2026.jpg?branch=production&width=3840&quality=75&auto=webp&crop=16:9",
    "tags": [
      "TIME",
      "2026 preview",
      "All of Us Are Dead",
      "Siren's Kiss"
    ]
  },
  {
    "id": "n15",
    "title": "K-Drama Actress Reveals Being Hit On By Three Celebrities At The Same Time",
    "summary": "In a candid variety show appearance, a popular K-drama actress revealed she was simultaneously pursued by three male celebrities — without any of them knowing about each other. Koreaboo reports the actress kept identities anonymous but hinted 'two are A-listers and one is a current co-star.' The clip has gone viral across Asian social media.",
    "category": "gossip",
    "source": "Koreaboo",
    "sourceUrl": "https://www.koreaboo.com",
    "date": "2026-06-14",
    "image": "https://sfile.chatglm.cn/images-ppt/3c6e73d2afc8.jpg",
    "tags": [
      "variety show",
      "dating rumor",
      "anonymous",
      "viral"
    ]
  },
  {
    "id": "n16",
    "title": "35-Year-Old Actor 'Clowned' Online After Surprise Reveal on Dating Show",
    "summary": "A 35-year-old K-actor was the subject of intense online discussion after a surprise reveal on a popular Korean dating show. Allkpop reports that fans were divided — some calling the appearance 'refreshingly honest,' others 'career self-sabotage.' The episode trended #1 on Korean Twitter for over 12 hours.",
    "category": "gossip",
    "source": "allkpop",
    "sourceUrl": "https://www.allkpop.com",
    "date": "2026-06-11",
    "image": "https://sfile.chatglm.cn/images-ppt/ed0f3015934b.jpg",
    "tags": [
      "dating show",
      "viral",
      "Twitter"
    ]
  },
  {
    "id": "n17",
    "title": "Kim Soo-hyun Reigns Supreme — Voted Korean Celebrity of the Year 2025",
    "summary": "Despite months out of the spotlight, Kim Soo-hyun was voted 'Korean Celebrity of the Year 2025' in a fan poll aggregating votes from 18 countries. The actor's 'Queen of Tears' performance and resilient comeback narrative were cited as key factors. The award was presented at a private ceremony in Seoul.",
    "category": "trending",
    "source": "Instagram (kdramaworld)",
    "sourceUrl": "https://www.instagram.com/popular/korean-celebrities-news-today",
    "date": "2026-01-15",
    "image": "https://sfile.chatglm.cn/images-ppt/5eb965d0a16d.jpg",
    "tags": [
      "Kim Soo-hyun",
      "award",
      "Celebrity of the Year",
      "Queen of Tears"
    ]
  },
  {
    "id": "n18",
    "title": "If Wishes Could Kill, Filing for Love, Gold Land — Wikipedia Logs Spring 2026 K-Drama Pipeline",
    "summary": "Wikipedia's 2026 South Korean television tracker logs an active spring pipeline: 'If Wishes Could Kill' (Netflix, April 24), 'Filing for Love' (tvN, April 25), 'Gold Land' (Hulu/Disney+, April 29), and 'My Royal Nemesis' (tvN, ongoing). The tracker is updated daily by community editors and serves as a reference for international fans.",
    "category": "upcoming",
    "source": "Wikipedia",
    "sourceUrl": "https://en.wikipedia.org/wiki/2026_in_South_Korean_television",
    "date": "2026-04-29",
    "image": "https://sfile.chatglm.cn/images-ppt/6f7c0678c6c8.jpg",
    "tags": [
      "Wikipedia",
      "spring 2026",
      "If Wishes Could Kill",
      "Gold Land"
    ]
  }
];

// ---------------------------------------------------------------------------
// TRENDING ACTORS / ACTRESSES
// ---------------------------------------------------------------------------
export const ACTORS: ActorProfile[] = [
  {
    id: "a1",
    name: "Kim Soo-hyun",
    role: "Actor",
    blurb:
      "Star of 'Queen of Tears' and 'It's Okay to Not Be Okay.' Made headlines in 2026 with a fast-tracked comeback after AI-fabricated defamation was exposed.",
    image: IMG.kimsoohyun,
    tags: ["comeback", "Queen of Tears", "fashion ambassador"],
    followers: "21.4M",
  },
  {
    id: "a2",
    name: "Suzy (Bae Su-ji)",
    role: "Actress & Singer",
    blurb:
      "Lead of 2026's most-anticipated fantasy mystery 'Delusion' opposite Kim Seon-ho. Former miss A member, now a top-tier actress and CF queen.",
    image: IMG.suzy,
    tags: ["Delusion", "miss A", "CF queen"],
    followers: "23.1M",
  },
  {
    id: "a3",
    name: "IU (Lee Ji-eun)",
    role: "Actress & Singer",
    blurb:
      "Set to star in Disney+'s 'Perfect Crown' alongside Byeon Woo-seok. Continues to balance K-pop superstardom with a critically acclaimed acting career.",
    image: IMG.actress,
    tags: ["Perfect Crown", "Disney+", "singer-actor"],
    followers: "33.7M",
  },
  {
    id: "a4",
    name: "Byeon Woo-seok",
    role: "Actor",
    blurb:
      "Breakout star of 'Lovely Runner' now headlining 'Perfect Crown.' One of the most sought-after leading men of 2026 with multiple endorsement deals.",
    image: IMG.actor,
    tags: ["Perfect Crown", "Lovely Runner", "leading man"],
    followers: "12.8M",
  },
  {
    id: "a5",
    name: "Kim Seon-ho",
    role: "Actor",
    blurb:
      "Returning to primetime with 'Delusion' opposite Suzy. The 'Hometown Cha-Cha-Cha' star has steadily rebuilt his career after a 2021 controversy.",
    image: IMG.actor2,
    tags: ["Delusion", "Hometown Cha-Cha-Cha", "comeback"],
    followers: "11.2M",
  },
  {
    id: "a6",
    name: "Hong Yi-seol",
    role: "Rising Actress",
    blurb:
      "Breakout star of tvN's 'My Royal Nemesis.' Recently denied dating rumors with co-star Heo Nam-jun, calling them 'a misunderstanding between close colleagues.'",
    image: IMG.actress2,
    tags: ["My Royal Nemesis", "rising star", "tvN"],
    followers: "3.4M",
  },
  {
    id: "a7",
    name: "Ju Ji-hoon",
    role: "Actor",
    blurb:
      "Veteran lead of 'Climax' (March 2026) and 'The Judge Returns.' Known for 'Kingdom,' 'Along with the Gods,' and a string of box-office hits.",
    image: IMG.actor3,
    tags: ["Climax", "Kingdom", "veteran"],
    followers: "8.9M",
  },
  {
    id: "a8",
    name: "Park Bo-young",
    role: "Actress",
    blurb:
      "Headlining 'Goldland' (April 2026, Disney+/Hulu). The 'Strong Woman Do Bong Soon' star remains one of Korea's most bankable rom-com leads.",
    image: IMG.actress3,
    tags: ["Goldland", "Strong Woman", "Disney+"],
    followers: "14.5M",
  },
];

// ---------------------------------------------------------------------------
// UPCOMING SERIES 2026 (curated calendar)
// ---------------------------------------------------------------------------
export const UPCOMING_SERIES: UpcomingSeries[] = [
  {
    id: "s1",
    title: "Doctor on the Edge",
    premiere: "June 1, 2026",
    platform: "ENA / Disney+",
    genre: "Medical Thriller",
    cast: "TBA",
    image: IMG.kdrama,
    hype: 8,
  },
  {
    id: "s2",
    title: "Teach You a Lesson",
    premiere: "June 5, 2026",
    platform: "Netflix",
    genre: "Dark Comedy",
    cast: "TBA",
    image: IMG.kdrama2,
    hype: 7,
  },
  {
    id: "s3",
    title: "Agent Kim Reactivated",
    premiere: "June 27, 2026",
    platform: "SBS / Netflix",
    genre: "Action Comedy",
    cast: "TBA",
    image: IMG.kdrama3,
    hype: 8,
  },
  {
    id: "s4",
    title: "See You at Work Tomorrow!",
    premiere: "June 2026",
    platform: "tvN",
    genre: "Workplace Slice-of-Life",
    cast: "TBA",
    image: IMG.couple,
    hype: 6,
  },
  {
    id: "s5",
    title: "Delusion",
    premiere: "2H 2026",
    platform: "TBA (likely Netflix)",
    genre: "Fantasy Mystery",
    cast: "Suzy, Kim Seon-ho",
    image: IMG.suzy,
    hype: 10,
  },
  {
    id: "s6",
    title: "Perfect Crown",
    premiere: "March 2026",
    platform: "Disney+",
    genre: "Modern-Monarchy Romance",
    cast: "IU, Byeon Woo-seok, Gong Seung-yeon",
    image: IMG.couple2,
    hype: 10,
  },
  {
    id: "s7",
    title: "Climax",
    premiere: "March 16, 2026",
    platform: "TBA",
    genre: "Thriller",
    cast: "Ju Ji-hoon",
    image: IMG.kdrama,
    hype: 8,
  },
  {
    id: "s8",
    title: "Goldland",
    premiere: "April 29, 2026",
    platform: "Hulu / Disney+",
    genre: "Drama",
    cast: "Park Bo-young",
    image: IMG.actress3,
    hype: 8,
  },
  {
    id: "s9",
    title: "A Shop for Killers S2",
    premiere: "2H 2026",
    platform: "Disney+",
    genre: "Action Thriller",
    cast: "Lee Dong-wook, Kim Hye-jun",
    image: IMG.kdrama3,
    hype: 9,
  },
  {
    id: "s10",
    title: "The Art of Sarah",
    premiere: "February 13, 2026",
    platform: "Netflix",
    genre: "Drama",
    cast: "Shin Hye-sun",
    image: IMG.actress,
    hype: 7,
  },
  {
    id: "s11",
    title: "All of Us Are Dead S2",
    premiere: "2026",
    platform: "Netflix",
    genre: "Zombie Horror",
    cast: "Ensemble",
    image: IMG.kpop,
    hype: 9,
  },
  {
    id: "s12",
    title: "Bloody Flower",
    premiere: "2026",
    platform: "Disney+",
    genre: "Period Drama",
    cast: "Ryeoun, Keum Sae-rok",
    image: IMG.actress2,
    hype: 7,
  },
];

// ---------------------------------------------------------------------------
// HERO FEATURES  (top stories for hero carousel)
// ---------------------------------------------------------------------------
// DERIVED from NEWS at module load, so it always reflects the newest "hot"
// articles — no manual edits needed.
const HERO_KICKER: Record<NewsCategory, string> = {
  gossip: "Scandal & Gossip",
  upcoming: "Most-Anticipated 2026",
  trending: "Trending Now",
  casting: "Casting News",
};

function buildHeroFeatures(items: NewsItem[], count = 3) {
  const hot = items.filter((n) => n.hot);
  const pool = hot.length >= count ? hot : items;

  const picked: NewsItem[] = [];
  for (const n of pool) {
    if (picked.length >= count) break;
    if (picked.some((p) => p.id === n.id)) continue;
    picked.push(n);
  }

  return picked.map((n) => ({
    id: `h-${n.id}`,
    kicker: HERO_KICKER[n.category] ?? "Trending Now",
    title: n.title,
    body: n.summary,
    image: n.image,
    link: n.id,
  }));
}

export const HERO_FEATURES = buildHeroFeatures(NEWS);

export const LAST_UPDATED = "2027-01-02T15:00:28.541Z";

// ---------------------------------------------------------------------------
// AUTO-GENERATED ARTICLE BODIES
// (generated by /home/z/my-project/scripts/generate-articles.mjs using z-ai LLM)
// Re-run the script to regenerate or add new articles.
// ---------------------------------------------------------------------------

// Merge auto-generated bodies into the NEWS array at module load.
// This keeps the curated NEWS array compact while letting each article render
// a full in-page body — readers stay on our site, original source is cited
// at the end of every article (see ArticleView component).
NEWS.forEach((item) => {
  const entry = ARTICLE_BODIES[item.id];
  if (entry) {
    // Support both legacy string[] format and new { body, takeaways } format.
    if (Array.isArray(entry)) {
      // Legacy: convert string[] to BodyBlock[] of paragraphs only.
      item.body = entry.map((text) => ({ type: "p", text }));
    } else if (entry.body && entry.body.length > 0) {
      item.body = entry.body;
      if (entry.takeaways && entry.takeaways.length > 0) {
        item.takeaways = entry.takeaways;
      }
    }
  }
});

/**
 * Slugify a title into an SEO-friendly URL slug.
 * Examples:
 *   "Kim Soo-hyun Returns to Work!" → "kim-soo-hyun-returns-to-work"
 *   "Delusion — Suzy & Kim Seon-ho Lead" → "delusion-suzy-kim-seon-ho-lead"
 */
export function slugify(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // strip accents
    .replace(/[''`]/g, "") // strip curly/straight apostrophes
    .replace(/&/g, "and") // & → and
    .replace(/[^a-z0-9\s-]/g, "") // remove other special chars
    .replace(/\s+/g, "-") // spaces → hyphens
    .replace(/-+/g, "-") // collapse multiple hyphens
    .replace(/^-|-$/g, "") // trim leading/trailing hyphens
    .slice(0, 80); // cap length for clean URLs
}

// Auto-generate slugs for any item missing one (and ensure uniqueness).
function assignSlugs(items: NewsItem[]): void {
  const used = new Set<string>();
  for (const item of items) {
    if (item.slug && !used.has(item.slug)) {
      used.add(item.slug);
      continue;
    }
    let base = slugify(item.title) || `article-${item.id}`;
    let slug = base;
    let n = 2;
    while (used.has(slug)) {
      slug = `${base}-${n++}`;
    }
    item.slug = slug;
    used.add(slug);
  }
}
assignSlugs(NEWS);

// Helper: get a news item by ID (used by ArticleView + deep links)
export function getNewsById(id: string): NewsItem | undefined {
  return NEWS.find((n) => n.id === id);
}

// Helper: get a news item by slug (used by /article/[slug] route)
export function getNewsBySlug(slug: string): NewsItem | undefined {
  return NEWS.find((n) => n.slug === slug);
}

// Helper: get related news (same category first, then cross-category fallback
// to fill the requested limit). Used by ArticleView for the "More from..." grid.
export function getRelatedNews(item: NewsItem, limit = 6): NewsItem[] {
  const sameCategory = NEWS.filter(
    (n) => n.id !== item.id && n.category === item.category
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  // Fall back to other categories to fill the remaining slots.
  // Prioritize items that share at least one tag, then by recency.
  const others = NEWS.filter(
    (n) => n.id !== item.id && n.category !== item.category
  );
  const withScore = others.map((n) => ({
    n,
    score: n.tags.filter((t) => item.tags.includes(t)).length,
  }));
  withScore.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.n.date < b.n.date ? 1 : -1;
  });
  const fillers = withScore.slice(0, limit - sameCategory.length).map((x) => x.n);
  return [...sameCategory, ...fillers];
}
