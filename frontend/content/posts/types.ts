// What a circle publishes: a common question with its answer, something worth knowing, or a tip.
export type CirclePostKind = "question" | "fact" | "tip";

export type CirclePost = {
  kind: CirclePostKind;
  title: string;
  text: string;
};
