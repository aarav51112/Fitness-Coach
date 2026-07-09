"use client";

import { useSession } from "@/app/lib/useSession";
import { useProgress } from "@/app/lib/useProgress";
import { ChatPanel } from "@/app/components/ChatPanel";
import { ProgressPanel } from "@/app/components/ProgressPanel";
import { Header } from "@/app/components/Header";

export default function Home() {
  const sessionId = useSession();
  const {
    messageCount,
    currentStreak,
    bestStreak,
    memberSince,
    tierIndex,
    progressFraction,
    remainingToNext,
    justLeveledUp,
    increment,
  } = useProgress();

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Header tierIndex={tierIndex} />
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <ProgressPanel
          messageCount={messageCount}
          currentStreak={currentStreak}
          bestStreak={bestStreak}
          memberSince={memberSince}
          tierIndex={tierIndex}
          progressFraction={progressFraction}
          remainingToNext={remainingToNext}
          justLeveledUp={justLeveledUp}
        />
        <div className="order-last flex min-h-0 flex-1 flex-col md:order-first">
          <ChatPanel sessionId={sessionId} onMessageSent={increment} />
        </div>
      </div>
    </div>
  );
}
