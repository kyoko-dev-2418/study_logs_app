export const CATEGORY_LIST = ["frontEnd", "infrastructure", "backEnd"] as const;

export type CategoryRecord = (typeof CATEGORY_LIST)[number];

export const CATEGORY_MAP= {
  frontEnd: "フロントエンド",
  backEnd: "バックエンド",
  infrastructure: "インフラ",
} as const;

export type CategoryLabel=(typeof CATEGORY_MAP)[CategoryRecord]