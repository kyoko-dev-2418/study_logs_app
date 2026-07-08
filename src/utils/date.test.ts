import { test, expect } from 'vitest';
import { dateFormatForDay, dateFormatForEdit, dateFormatForList, dateFormatForMonth } from './date';




// dateFormatForEdit
test.each([
  {input:'2018-1-1',expected:'2018-01-01'},
    {input:'2018-5-10',expected:'2018-05-10'},
    {input:'2018-11-11',expected:'2018-11-11'},
])('dateFormatForList("$input") は"$expected" を返すべき', ({ input, expected }) => {
expect(dateFormatForEdit(input)).toBe(expected)
});

// dateFormatForList
test.each([
  {input:'2018-1-1',expected:'2018/01/01'},
    {input:'2018-5-10',expected:'2018/05/10'},
    {input:'2018-11-11',expected:'2018/11/11'},
])('dateFormatForList("$input") は"$expected" を返すべき', ({ input, expected }) => {
expect(dateFormatForList(input)).toBe(expected)
});

// dateFormatForMonth
test.each([
  {input:'2018-1-1',expected:'2018/1'},
    {input:'2018-5-10',expected:'2018/5'},
    {input:'2018-11-11',expected:'2018/11'},
])('dateFormatForMonth("$input") は"$expected" を返すべき', ({ input, expected }) => {
expect(dateFormatForMonth(input)).toBe(expected)
});


// dateFormatForDayのテスト
test.each([
    {input:'2018-1-1',expected:'1/1'},
    {input:'2018-5-10',expected:'5/10'},
    {input:'2018-11-11',expected:'11/11'},
])('dateFormatForDay("$input") は "$expected" を返すべき', ({ input, expected }) => {
  expect(dateFormatForDay(input)).toBe(expected)
});