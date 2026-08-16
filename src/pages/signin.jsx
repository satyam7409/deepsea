import { SignIn as ClerkSignIn } from "@clerk/clerk-react";

export default function SignInPage() {
    return (
        <div className="flex justify-center items-center h-screen">
            <ClerkSignIn routing="path" path="/sign-in" afterSignInUrl="/dashboard" />
        </div>
    );
}