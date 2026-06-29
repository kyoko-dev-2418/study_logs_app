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


export const dateEditFormat = (date: string) => {
  const newDate = new Date(date);
  if (isNaN(newDate.getTime()))
    throw new Error("日付が不正な値です。入力し直してください。");
  const year = newDate.getFullYear();
  const month = String(newDate.getMonth() + 1).padStart(2, "0");
  const day = String(newDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};


export const dateFormat = (date: string) => {
  const newDate = new Date(date);
  const year = newDate.getFullYear();
  const month = String(newDate.getMonth() + 1).padStart(2, "0");
  const day = String(newDate.getDate()).padStart(2, "0");
  return `${year}/${month}/${day}`;
};