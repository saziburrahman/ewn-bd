import LoginForm from "@/components/Forms/LoginForm";

export default function Home() {
  return (
    <section className="flex-1 flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </section>
  );
}
