import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <SignIn
        appearance={{
          variables: {
            colorPrimary: "#2D6A4F",
            colorBackground: "#F7FBF8",
            borderRadius: "1rem",
          },
        }}
      />
    </div>
  );
}
