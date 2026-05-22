import { SectionTitle } from "../../components/SectionTitle";

export const MySummary = () => {
  const mySummaryDatas = [
    {
      type: "総学習時間",
      value: "20.5",
    },
    {
      type: "1日の平均学習時間",
      value: "1",
    },
    {
      type: "今月学習時間",
      value: "20",
    },
    {
      type: "前月比",
      value: "+5",
    },
  ];
  return (
    <div>
      <SectionTitle img={"/mySummary.png"} text={"マイサマリー"} />
      <ul className="flex gap-2 flex-wrap">
        {mySummaryDatas.map((item) => {
          return (
            <li
              className="py-3 px-5 border-[1px] border-solid border-lineGray shadow-md rounded-xs w-[200px] text-center"
              key={item.type}
            >
              <p>{item.type}</p>
              <p>
                <span className="font-bold text-[32px] text-customBlue mr-1">
                  {item.value}
                </span>
                h
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
