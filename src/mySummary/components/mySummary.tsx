import { SectionTitle } from "../../components/SectionTitle";
import { useMySummary } from "../hooks/useMySummary";



export const MySummary = () => {
  const mySummaryData = useMySummary();

  return (
    <div>
      <SectionTitle img={"/mySummary.png"} text={"マイサマリー"} />
      {!mySummaryData && (
        <p>保存されたレコードが存在しません。早速学習を始めよう!</p>
      )}
      {mySummaryData !== null && (
        <ul className="flex gap-2 flex-wrap">
          {mySummaryData.map((item) => {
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
      )}
    </div>
  );
};
