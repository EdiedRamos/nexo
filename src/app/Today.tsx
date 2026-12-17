"use client";

import { BalanceCard } from "@/components/today/BalanceCard";
import { MacrosCard } from "@/components/today/MacrosCard";
import { TrainingCard } from "@/components/today/TrainingCard";
import { WeekChart } from "@/components/today/WeekChart";
import { calculateCalorieBalance } from "@/domain/calories";
import { mockBalance, mockDevice, mockUser, mockWeek } from "@/mocks/today";
import { useDiary } from "@/services/diary";

export default function Today() {
  const { food } = useDiary();
  const balance = mockBalance;
  return (
    <main className="mx-auto min-h-screen max-w-md px-4 pb-32 pt-8">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Domingo, 13 dic</p>
          <h1 className="text-2xl font-bold">Hola, {mockUser.name}</h1>
        </div>
        <div className="flex size-11 items-center justify-center rounded-full border border-border bg-card font-semibold text-primary">
          {mockUser.name[0]}
        </div>
      </header>
      <div className="space-y-4">
        <BalanceCard
          goal={balance.goal}
          food={food}
          exercise={balance.exercise}
          available={calculateCalorieBalance(balance.goal, food, balance.exercise)}
        />
        <div className="grid grid-cols-2 gap-4">
          <MacrosCard macros={balance.macros} goals={balance.macroGoals} />
          <TrainingCard minutes={balance.trainedMinutes} device={mockDevice} />
        </div>
        <WeekChart days={mockWeek} />
      </div>
    </main>
  );
}
