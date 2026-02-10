import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <SignUp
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
