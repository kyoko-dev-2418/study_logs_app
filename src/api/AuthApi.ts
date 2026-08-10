import supabase from "../lib/supabase";

// 新規ユーザー登録
export const createUser = async (newEmail: string, newPassword: string) => {
  try {
    const { data, error } = await supabase.auth.signUp({
      email: newEmail,
      password: newPassword,
    });
    if (error) throw error;
    if (!data.user) throw new Error("ユーザーデータの取得に失敗しました");
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("新規登録処理でエラーが発生しました。", {
      cause: error,
    });
  }
};

// ログイン
export const doLogin = async (newEmail: string, newPassword: string) => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: newEmail,
      password: newPassword,
    });
    if (error) throw error;
    if (!data.user) throw new Error("ユーザーデータの取得に失敗しました");
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("ログイン処理でエラーが発生しました。", {
      cause: error,
    });
  }
};

// ログアウトの処理を追加
export const doLogout = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
};

// セッション情報の確認
export const fetchSession = async () => {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data;
  } catch (error) {
    throw new Error("セッション取得でエラーが発生しました。", {
      cause: error,
    });
  }
};
