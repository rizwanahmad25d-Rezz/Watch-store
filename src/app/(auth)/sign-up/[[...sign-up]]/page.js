import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Join ChronoElite</h1>
        <p className="text-gray-400">Create your account to start exploring</p>
      </div>
      <SignUp 
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "bg-gray-800 border border-gray-700",
            headerTitle: "text-white",
            headerSubtitle: "text-gray-400",
            socialButtonsBlockButton: "border-gray-600 hover:bg-gray-700",
            formButtonPrimary: "bg-yellow-500 hover:bg-yellow-600",
            footerActionLink: "text-yellow-400 hover:text-yellow-300"
          }
        }}
      />
    </div>
  );
}