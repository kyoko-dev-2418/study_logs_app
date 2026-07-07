import { test, expect } from 'vitest';
import { dateFormatForDay } from './date';

// dateFormatForDayのテスト
test.each([
    {input:'2018-01-01',expected:'1/1'},
    {input:'2018-05-10',expected:'5/10'},
    {input:'2018-11-11',expected:'11/11'},
])('dateFormatForDay("$input") は "$expected" を返すべき', ({ input, expected }) => {
  expect(dateFormatForDay(input)).toBe(expected)
});