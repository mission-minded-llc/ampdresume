import "@testing-library/jest-dom";
import { signIn } from "next-auth/react";
import { fireEvent, render, waitFor } from "@testing-library/react";
import * as Sentry from "@sentry/react";
import { SignIn } from "./SignIn";
import { expect } from "@jest/globals";

jest.mock("next-auth/react", () => ({
  signIn: jest.fn(),
}));

jest.mock("@sentry/react", () => ({
  captureException: jest.fn(),
}));

describe("SignIn", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.history.pushState({}, "", "/");
  });

  it("renders correctly", () => {
    const { getByText } = render(<SignIn />);
    expect(getByText("Email Address")).toBeInTheDocument();
    expect(getByText("Sign in with Email")).toBeInTheDocument();
    expect(getByText("Google")).toBeInTheDocument();
    expect(getByText("LinkedIn")).toBeInTheDocument();
    expect(getByText("Sign In")).toBeInTheDocument();
  });

  it("explains the resume pool when the visitor is hiring", () => {
    const { getByRole, getByText } = render(<SignIn destination="recruit" />);

    expect(getByRole("heading", { name: "Sign in to search" })).toBeInTheDocument();
    expect(getByText(/opted in to be found/)).toBeInTheDocument();
  });

  it("handles form submission", async () => {
    (signIn as jest.Mock).mockResolvedValueOnce({});

    const { getByText, getByLabelText } = render(<SignIn />);
    const emailInput = getByLabelText("Email Address *");
    const submitButton = getByText("Sign in with Email");

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(signIn).toHaveBeenCalledWith("email", {
        email: "test@example.com",
        callbackUrl: "/edit/profile",
      });
    });
  });

  it("displays error message on form submission failure", async () => {
    (signIn as jest.Mock).mockRejectedValueOnce(new Error("Sign in failed"));

    const { getByLabelText, getByText, findByText } = render(<SignIn />);
    const emailInput = getByLabelText("Email Address *");
    const submitButton = getByText("Sign in with Email");

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.click(submitButton);

    await findByText("An error occurred. Please try again later.");

    expect(Sentry.captureException).toHaveBeenCalledWith(new Error("Sign in failed"));
  });

  it("keeps a same-site callback from the query string", async () => {
    window.history.pushState({}, "", "/login?callbackUrl=/recruit");
    (signIn as jest.Mock).mockResolvedValueOnce({});

    const { getByText, getByLabelText } = render(<SignIn />);

    fireEvent.change(getByLabelText("Email Address *"), {
      target: { value: "test@example.com" },
    });
    fireEvent.click(getByText("Sign in with Email"));

    await waitFor(() => {
      expect(signIn).toHaveBeenCalledWith("email", {
        email: "test@example.com",
        callbackUrl: "/recruit",
      });
    });

    window.history.pushState({}, "", "/");
  });

  it("handles social sign-in with Google", async () => {
    const { getByText } = render(<SignIn />);
    const btn = getByText("Google");

    fireEvent.click(btn);

    await waitFor(() => {
      expect(signIn).toHaveBeenCalledWith("google", {
        callbackUrl: "/edit/profile",
      });
    });
  });

  it("handles social sign-in with LinkedIn", async () => {
    const { getByText } = render(<SignIn />);
    const btn = getByText("LinkedIn");

    fireEvent.click(btn);

    await waitFor(() => {
      expect(signIn).toHaveBeenCalledWith("linkedin", {
        callbackUrl: "/edit/profile",
      });
    });
  });
});
