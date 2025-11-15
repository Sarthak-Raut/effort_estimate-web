import Link from "next/link";
import { Header } from "@/components/layout";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-br from-bg to-bg-dark">
        <main className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-5xl font-bold text-text mb-6">
            Effort Estimate
          </h1>
          <p className="text-xl text-text-muted mb-8 max-w-2xl">
            A modern chat interface for effort estimation. you can estimate the effort of your project by chatting with the bot.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/chat"
              className="px-8 py-3 bg-bg-light text-text rounded-lg hover:bg-bg transition-colors font-semibold text-lg border border-border"
            >
              Start Chatting
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
