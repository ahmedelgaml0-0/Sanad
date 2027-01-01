export type LegalPage = {
  title: string;
  updatedOn: string; // YYYY-MM-DD
  intro: string;
  sections: { title: string; text?: string; points?: string[] }[];
};
