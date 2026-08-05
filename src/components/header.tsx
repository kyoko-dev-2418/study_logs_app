import type { User } from "@supabase/supabase-js";
import { doLogout } from "../api/AuthApi";

interface HeaderProps {
  user: User | null;
  handleUserChange: (user: User | null) => void;
}

export const Header = ({ user, handleUserChange }: HeaderProps) => {
  const handleLogout = async () => {
    try {
      await doLogout();
      handleUserChange(null);
    } catch (error) {
      console.error("ログアウト処理中にエラーが発生しました", error);
    }
  };

  return (
    <header className="py-2">
      <div className="container flex justify-between">
        <h1 className="text-2xl font-bold">MY STUDY LOGS</h1>
        {user !== null && <button className="bg-customBlue text-sm text-customWhite p-2 rounded-lg w-30 border-solid border-[2px] border-customBlue duration-300 hover:text-textBlack hover:bg-[#D0D1FE]" onClick={handleLogout}>ログアウト</button>}
      </div>
    </header>
  );
};
