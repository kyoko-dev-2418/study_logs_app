// 今現在
const getNowDate = () => new Date();

// 今月
export const getCurrentMonthKey = () => {
  const nowDate = getNowDate();
  const currentYear = nowDate.getFullYear();
  const currentMonth = String(nowDate.getMonth() + 1).padStart(2, "0");
  return `${currentYear}-${currentMonth}`;
};

// 先月
export const getPreviousMonth = () => {
  const nowDate = getNowDate();
  const lastMonthDate = new Date(
    nowDate.getFullYear(),
    nowDate.getMonth() - 1,
    1,
  );
  const lastYear = lastMonthDate.getFullYear();
  const lastMonth = String(lastMonthDate.getMonth() + 1).padStart(2, "0");

  return `${lastYear}-${lastMonth}`;
};

export const dateFormatForEdit = (date: string) => {
  const newDate = new Date(date);
  if (isNaN(newDate.getTime()))
    throw new Error("日付が不正な値です。入力し直してください。");
  const year = newDate.getFullYear();
  const month = String(newDate.getMonth() + 1).padStart(2, "0");
  const day = String(newDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const dateFormatForList = (date: string) => {
  const newDate = new Date(date);
  const year = newDate.getFullYear();
  const month = String(newDate.getMonth() + 1).padStart(2, "0");
  const day = String(newDate.getDate()).padStart(2, "0");
  return `${year}/${month}/${day}`;
};

const parseDate=(date: string)=>{
 const parts = date.split("-");
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  return {
    year:year,
    month:month,
    day:day
  }
}
export const dateFormatForMonth = (date: string) => {
  const{year,month}=parseDate(date)
  return `${year}/${month}`;
};

export const dateFormatForDay = (date: string) => {
 const{month,day}=parseDate(date);
  return `${month}/${day}`;
};