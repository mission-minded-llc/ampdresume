import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import { expect } from "@jest/globals";
import { SignIn } from "./SignIn";
import SignInPage from "./page";

jest.mock("./SignIn", () => ({
  SignIn: jest.fn(() => <div>Mocked SignIn Component</div>),
}));

describe("SignInPage", () => {
  beforeEach(() => {
    jest.mocked(SignIn).mockClear();
  });

  it("renders the SignIn component", async () => {
    const page = await SignInPage({ searchParams: Promise.resolve({}) });
    const { getByText } = render(page);
    expect(getByText("Mocked SignIn Component")).toBeInTheDocument();
    expect(jest.mocked(SignIn).mock.calls.map(([props]) => props)).toEqual([
      { destination: "resume" },
    ]);
  });

  it("opens the hiring desk after sign-in when that was the requested path", async () => {
    const page = await SignInPage({
      searchParams: Promise.resolve({ callbackUrl: "/recruit" }),
    });
    render(page);
    expect(jest.mocked(SignIn).mock.calls.map(([props]) => props)).toEqual([
      { destination: "recruit" },
    ]);
  });

  it("ignores a callback that leaves the site", async () => {
    const page = await SignInPage({
      searchParams: Promise.resolve({ callbackUrl: "https://example.com" }),
    });
    render(page);
    expect(jest.mocked(SignIn).mock.calls.map(([props]) => props)).toEqual([
      { destination: "resume" },
    ]);
  });
});
