import { describe, expect, it } from "vitest";
import { vi } from "vitest";
import { fetchSession } from "./AuthApi";
import { AuthError } from "@supabase/supabase-js";


vi.mock("../lib/supabase", () => ({
  default: {
    auth: {
      getSession: vi.fn(),
    },
  },
}));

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