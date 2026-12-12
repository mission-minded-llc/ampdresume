import { titleSuffix } from "@/constants";
import { safeCallbackUrl } from "@/lib/safeCallbackUrl";
import { SignIn } from "./SignIn";

export function generateMetadata() {
  return {
    title: `Sign In ${titleSuffix}`,
  };
}

/**
 * Sign-in screen. Copy changes when the visitor is returning to the hiring desk.
 *
 * @param searchParams Query string from the login URL.
 * @param searchParams.callbackUrl Path to open after sign-in. The hiring desk gets its own copy.
 * @returns The sign-in form.
 */
export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.callbackUrl) ? params.callbackUrl[0] : params.callbackUrl;
  const destination = safeCallbackUrl(raw) === "/recruit" ? "recruit" : "resume";

  return <SignIn destination={destination} />;
}
