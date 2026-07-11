import { test, expect, beforeEach, vi, afterEach } from "vitest";
import {
  dateFormatForDay,
  dateFormatForList,
  dateFormatForMonth,
  getCurrentMonthKey,
  getPreviousMonth,
} from "./date";

// dateFormatForList
test.each([
  { input: "2018-01-01", expected: "2018/01/01" },
  { input: "2018-05-10", expected: "2018/05/10" },
  { input: "2024-12-31", expected: "2024/12/31" },
  { input: "2024-02-29", expected: "2024/02/29" },
])(
  'dateFormatForList("$input") は"$expected" を返すべき',
  ({ input, expected }) => {
    expect(dateFormatForList(input)).toBe(expected);
  },
);

// dateFormatForMonth
test.each([
  { input: "2018-01-01", expected: "2018/1" },
  { input: "2018-05-10", expected: "2018/5" },
  { input: "2024-12-31", expected: "2024/12" },
])(
  'dateFormatForMonth("$input") は"$expected" を返すべき',
  ({ input, expected }) => {
    expect(dateFormatForMonth(input)).toBe(expected);
  },
);

// dateFormatForDayのテスト
test.each([
  { input: "2018-01-01", expected: "1/1" },
  { input: "2018-05-10", expected: "5/10" },
  { input: "2024-12-31", expected: "12/31" },
])(
  'dateFormatForDay("$input") は "$expected" を返すべき',
  ({ input, expected }) => {
    expect(dateFormatForDay(input)).toBe(expected);
  },
);


beforeEach(() => {
  // 日時のモックを有効化
  vi.useFakeTimers()
})

afterEach(() => {
  // 実際の日時に戻す
  vi.useRealTimers()
})

test('現在が 2023/01/15 の場合、今月は 2023-01',()=>{
  vi.setSystemTime(new Date('2023/01/15 12:00:00'));

  expect(getCurrentMonthKey()).toBe("2023-01")
});
test('現在が 2023/04/15 の場合、今月は 2023-04',()=>{
  vi.setSystemTime(new Date('2023/04/15 12:00:00'));

  expect(getCurrentMonthKey()).toBe("2023-04")
});

test('現在が 2023/01/15 の場合、先月は 2022-12',()=>{
  vi.setSystemTime(new Date('2023/01/15 12:00:00'));

  expect(getPreviousMonth()).toBe("2022-12")
});
test('現在が 2023/04/15 の場合、先月は 2023-03',()=>{
  vi.setSystemTime(new Date('2023/04/15 12:00:00'));

  expect(getPreviousMonth()).toBe("2023-03")
});