export type learningAnalysisTabType = "daily" | "monthly" | "category";

export type learningAnalysisTabListType = {
  title: "日別" | "月別" | "カテゴリ別";
  type: "daily" | "monthly" | "category";
};


// DailyAnalysis
export interface dailyDataType {
  date: string;
  value: number;
}

export interface newDailyDataType {
  date: string;
  label: string;
  value: number;
}


// MonthAnalysis
export interface monthlyDataType {
  date: string;
  value: number;
}

export interface newMonthlyDataType {
  date: string;
  label: string;
  value: number;
}


export interface categoryDataType {
  displayName: string;
  label: string;
  value: number;
}