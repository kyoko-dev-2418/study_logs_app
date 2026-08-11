import type { User } from "@supabase/supabase-js";
import { describe, expect, it, vi } from "vitest";
import App from "./App";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";


const dummyUser = {
  id: "1",
  app_metadata: {},
  user_metadata: {},
  aud: "authenticated",
  created_at: "2026-08-07T00:00:00.000Z",
} as User;

vi.mock("./pages/Auth", () => ({
  default: ({
    handleUserChange,
  }: {
    handleUserChange: (user: User) => void;
  }) => (
    <button
      data-testid="login-button"
      onClick={() => handleUserChange(dummyUser)}
    >
      ログイン成功
    </button>
  ),
}));
vi.mock("./api/AuthApi", () => ({
  fetchSession: vi.fn().mockResolvedValue({
    session: null,
  }),
}));

describe("App", () => {
  it("ログインボタンを押したときにダミーユーザー情報が正しく渡されること", async () => {
    const user = userEvent.setup();

    render(<App />);
    const loginButton = screen.getByTestId("login-button");

    await user.click(loginButton);

    expect(screen.queryByTestId("login-button")).not.toBeInTheDocument();
  });
});




describe("fetchSession", () => {

it("APIからのsessionがnullならログイン画面を表示する", async () => {

   render(<App />);

  expect(screen.queryByText(/ログイン/i)).toBeInTheDocument();
 });
});