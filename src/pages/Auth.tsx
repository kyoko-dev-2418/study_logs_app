import { useState } from "react";
import { createUser, doLogin } from "../api/AuthApi";
import type { User } from "@supabase/supabase-js";

interface AuthFormProps {
  handleUserChange: (user: User) => void;
}

export default function AuthForm({ handleUserChange }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const isValid = email.trim() !== "" && password.trim() !== "";

  const handleCreateUser = async () => {
    try {
      const newUser = await createUser(email, password);
      if (!newUser.user) throw new Error("ユーザー登録に失敗しました。");
      handleUserChange(newUser.user);
    } catch (err) {
      console.error("ユーザー登録処理中にエラーが発生しました", err);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("予期せぬエラーが発生しました");
      }
    }
  };
  const handleLogin = async () => {
    try {
      const newUser = await doLogin(email, password);
      if (!newUser.user)
        throw new Error("認証に失敗しました。入力内容を確認してください。");
      handleUserChange(newUser.user);
    } catch (err) {
      console.error("ログイン処理中にエラーが発生しました", err);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("予期せぬエラーが発生しました");
      }
    }
  };

  return (
      <div className="w-full max-w-sm p-6 bg-white rounded shadow space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            メールアドレス
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">パスワード</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
          />
        </div>
        {error && <p className="text-[#F16365] font-bold text-sm mb-2">{error}</p>}
        <div className="flex gap-3 pt-2">
          <button
            disabled={!isValid}
            onClick={handleCreateUser}
            className={`flex-1 py-2 rounded text-white 
            ${isValid ? "bg-blue-500 hover:bg-blue-600" : "bg-blue-300 cursor-not-allowed"}`}
          >
            登録
          </button>

          <button
            disabled={!isValid}
            onClick={handleLogin}
            className={`flex-1 py-2 rounded text-white 
            ${isValid ? "bg-gray-700 hover:bg-gray-800" : "bg-gray-400 cursor-not-allowed"}`}
          >
            ログイン
          </button>
        </div>
      </div>
  );
}
