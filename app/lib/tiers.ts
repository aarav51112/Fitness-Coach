export type Tier = {
  name: string;
  min: number;
  max: number;
};

export const TIERS: Tier[] = [
  { name: "Rookie", min: 0, max: 10 },
  { name: "Dedicated", min: 11, max: 25 },
  { name: "Warrior", min: 26, max: 50 },
  { name: "Champion", min: 51, max: 100 },
  { name: "Legend", min: 101, max: Infinity },
];

export function getTierIndex(messageCount: number): number {
  return TIERS.findIndex((t) => messageCount >= t.min && messageCount <= t.max);
}

export function getTier(messageCount: number): Tier {
  return TIERS[getTierIndex(messageCount)] ?? TIERS[TIERS.length - 1];
}

export function getRemainingToNext(messageCount: number): number | null {
  const tier = getTier(messageCount);
  if (tier.max === Infinity) return null;
  return tier.max - messageCount + 1;
}

export function getProgressFraction(messageCount: number): number {
  const tier = getTier(messageCount);
  if (tier.max === Infinity) return 1;
  const span = tier.max - tier.min + 1;
  return (messageCount - tier.min) / span;
}
