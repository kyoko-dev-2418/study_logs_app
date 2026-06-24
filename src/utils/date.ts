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
export const getPreviousYearMonth = () => {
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
