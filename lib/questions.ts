export type Option = { value: string; label: string; mood: Mood; color: string };
export type Mood = "laugh" | "smile" | "sad" | "angry";

// "scale" = choix unique avec smileys ; "text" = texte libre seul
export type Question = {
  id: string;
  text: string;
  type: "scale" | "text";
  options?: Option[];
  comment?: boolean;
};
export type Section = { title: string; questions: Question[] };
export type Survey = { title: string; banner?: string; sections: Section[] };

export const FOUR_POINTS: Option[] = [
  { value: "Oui tout à fait", label: "Oui tout à fait", mood: "laugh", color: "#4fb58f" },
  { value: "Oui plutôt", label: "Oui plutôt", mood: "smile", color: "#3a43b5" },
  { value: "Non plutôt pas", label: "Non plutôt pas", mood: "sad", color: "#d9843f" },
  { value: "Non pas du tout", label: "Non pas du tout", mood: "angry", color: "#d9535c" },
];

export const YES_NO: Option[] = [
  { value: "Oui", label: "Oui", mood: "smile", color: "#3a43b5" },
  { value: "Non", label: "Non", mood: "sad", color: "#d9843f" },
];

// ✏️ Modifiez ce fichier pour personnaliser les questions.
export const survey: Survey = {
  title: "MON FEEDBACK DE FIN D'ANNÉE 2026",
  banner:
    "Tu peux sauvegarder tes réponses en brouillon via le bouton « Enregistrer comme brouillon » et les envoyer quand tu le souhaites.",
  sections: [
    {
      title: "Mon année en un coup d'œil",
      questions: [
        { id: "q1", text: "Je suis fier de ce que j'ai accompli cette année.", type: "scale", options: FOUR_POINTS, comment: true },
        { id: "q2", text: "J'ai eu l'opportunité d'apprendre et de progresser.", type: "scale", options: FOUR_POINTS, comment: true },
      ],
    },
    {
      title: "Mon équipe et ma collaboration",
      questions: [
        { id: "q3", text: "J'ai reçu du feedback régulier de mon manager.", type: "scale", options: YES_NO, comment: true },
        { id: "q4", text: "Mes objectifs pour l'an prochain", type: "text" },
      ],
    },
  ],
};
