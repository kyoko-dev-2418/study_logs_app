export type LearningAnalysisTabType = "daily" | "monthly" | "category";

export type LearningAnalysisTabListType = {
  title: "日別" | "月別" | "カテゴリ別";
  type: "daily" | "monthly" | "category";
};


// DailyAnalysis
export interface DailyDataType {
  date: string;
  value: number;
}

export interface NewDailyDataType {
  date: string;
  label: string;
  value: number;
}


// MonthAnalysis
export interface MonthlyDataType {
  date: string;
  value: number;
}

export interface NewMonthlyDataType {
  date: string;
  label: string;
  value: number;
}


export interface CategoryDataType {
  displayName: string;
  label: string;
  value: number;
}