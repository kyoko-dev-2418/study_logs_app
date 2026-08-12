import { describe, expect, it } from "vitest";
import { vi } from "vitest";
import { createUser, doLogin, doLogout, fetchSession } from "./AuthApi";
import { AuthError } from "@supabase/supabase-js";

vi.mock("../lib/supabase", () => ({
  default: {
    auth: {
      getSession: vi.fn(),
      signUp: vi.fn(),
      signInWithPassword: vi.fn(),
      signOut: vi.fn(),
    },
  },
}));

// セッション情報の確認のテスト
describe("fetchSession", () => {
  it("セッション情報を取得できる", async () => {
    const mockSession = {
      access_token: "test-access-token",
      refresh_token: "test-refresh-token",
      expires_in: 3600,
      expires_at: 1780000000,
      token_type: "bearer" as const,
      user: {
        id: "test-user-id",
        app_metadata: {},
        user_metadata: {},
        aud: "authenticated",
        created_at: "2026-08-08T00:00:00.000Z",
      },
    };

    const { default: mockSupabase } = await import("../lib/supabase");

    vi.mocked(mockSupabase.auth.getSession).mockResolvedValue({
      data: {
        session: mockSession,
      },
      error: null,
    });

    const result = await fetchSession();

    expect(result.session).toEqual(mockSession);
  });

  it("セッション取得でエラーが発生した場合、エラーをthrowする", async () => {
    const mockError = new AuthError("Supabase error");

    const { default: mockSupabase } = await import("../lib/supabase");

    vi.mocked(mockSupabase.auth.getSession).mockResolvedValue({
      data: {
        session: null,
      },
      error: mockError,
    });

    await expect(fetchSession()).rejects.toThrow(
      "セッション取得でエラーが発生しました。",
    );
  });
});

// 新規ユーザー登録のテスト
describe("createUser", () => {
  const email = "test@example.com";
  const password = "password123";

  it("登録が成功したら、ユーザー情報とセッション情報を取得できる", async () => {
    const mockUser = {
      id: "test-user-id",
      app_metadata: {},
      user_metadata: {},
      aud: "authenticated",
      created_at: "2026-08-08T00:00:00.000Z",
    };
    const mockSession = {
      access_token: "test-access-token",
      refresh_token: "test-refresh-token",
      expires_in: 3600,
      expires_at: 1780000000,
      token_type: "bearer" as const,
      user: {
        id: "test-user-id",
        app_metadata: {},
        user_metadata: {},
        aud: "authenticated",
        created_at: "2026-08-08T00:00:00.000Z",
      },
    };

    const { default: mockSupabase } = await import("../lib/supabase");

    vi.mocked(mockSupabase.auth.signUp).mockResolvedValue({
      data: {
        user: mockUser,
        session: mockSession,
      },
      error: null,
    });

    const result = await createUser(email, password);

    expect(result).toEqual({
      user: mockUser,
      session: mockSession,
    });
  });

  it("ユーザー、セッション情報がnullの場合、エラーをthrowする", async () => {
    const { default: mockSupabase } = await import("../lib/supabase");

    vi.mocked(mockSupabase.auth.signUp).mockResolvedValue({
      data: {
        user: null,
        session: null,
      },
      error: null,
    });
    await expect(createUser(email, password)).rejects.toThrow(
      "新規登録処理でエラーが発生しました。",
    );
  });

  it("ユーザー、セッション情報がnull、エラーが発生した場合、エラーをthrowする", async () => {
    const mockError = new AuthError("Supabase error");

    const { default: mockSupabase } = await import("../lib/supabase");

    vi.mocked(mockSupabase.auth.signUp).mockResolvedValue({
      data: {
        user: null,
        session: null,
      },
      error: mockError,
    });

    await expect(createUser(email, password)).rejects.toThrow(
      "新規登録処理でエラーが発生しました。",
    );
  });
});

// ログインのテスト
describe("signInWithPassword", () => {
  const email = "test@example.com";
  const password = "password123";

  it("登録が成功したら、ユーザー情報とセッション情報を取得できる", async () => {
    const mockUser = {
      id: "test-user-id",
      app_metadata: {},
      user_metadata: {},
      aud: "authenticated",
      created_at: "2026-08-08T00:00:00.000Z",
    };
    const mockSession = {
      access_token: "test-access-token",
      refresh_token: "test-refresh-token",
      expires_in: 3600,
      expires_at: 1780000000,
      token_type: "bearer" as const,
      user: {
        id: "test-user-id",
        app_metadata: {},
        user_metadata: {},
        aud: "authenticated",
        created_at: "2026-08-08T00:00:00.000Z",
      },
    };

    const { default: mockSupabase } = await import("../lib/supabase");

    vi.mocked(mockSupabase.auth.signInWithPassword).mockResolvedValue({
      data: {
        user: mockUser,
        session: mockSession,
      },
      error: null,
    });

    const result = await doLogin(email, password);

    expect(result).toEqual({
      user: mockUser,
      session: mockSession,
    });
  });

  it("ユーザー、セッション情報がnull、エラーが発生した場合、エラーをthrowする", async () => {
    const mockError = new AuthError("Supabase error");

    const { default: mockSupabase } = await import("../lib/supabase");

    vi.mocked(mockSupabase.auth.signInWithPassword).mockResolvedValue({
      data: {
        user: null,
        session: null,
      },
      error: mockError,
    });

    await expect(doLogin(email, password)).rejects.toThrow(
      "ログイン処理でエラーが発生しました。",
    );
  });
});

// ログアウトのテスト
describe("doLogout", () => {
  it("エラーがnullの場合は何も返さない", async () => {
    const { default: mockSupabase } = await import("../lib/supabase");

    vi.mocked(mockSupabase.auth.signOut).mockResolvedValue({
      error: null,
    });

    await expect(doLogout()).resolves.not.toThrow();
  });
  it("エラーが発生した場合、エラーをthrowする", async () => {
    const { default: mockSupabase } = await import("../lib/supabase");
    const mockError = new AuthError("Supabase error");
    vi.mocked(mockSupabase.auth.signOut).mockResolvedValue({
      error: mockError,
    });

    await expect(doLogout()).rejects.toThrow(mockError.message);
  });
});
