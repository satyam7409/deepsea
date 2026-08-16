import { SignUp as ClerkSignUp } from "@clerk/clerk-react";

export default function SignUpPage() {
    return (
        <div className="flex justify-center items-center h-screen">
            <ClerkSignUp routing="path" path="/sign-up" afterSignUpUrl="/dashboard" />
        </div>
    );
}