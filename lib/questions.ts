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

export const FREQUENCY: Option[] = [
  { value: "Rarement", label: "Rarement", mood: "angry", color: "#d9535c" },
  { value: "De temps en temps", label: "De temps en temps", mood: "sad", color: "#d9843f" },
  { value: "Souvent", label: "Souvent", mood: "smile", color: "#3a43b5" },
  { value: "Je le vois plus que mes gosses", label: "Je le vois plus que mes gosses", mood: "laugh", color: "#4fb58f" },
];

// ✏️ Modifiez ce fichier pour personnaliser les questions.
export const survey: Survey = {
  title: "MON FEEDBACK SUR BATMAN - FIN D'ANNÉE 2026",
  banner:
    "Tu peux sauvegarder tes réponses en brouillon via le bouton « Enregistrer comme brouillon » et les envoyer quand tu le souhaites.",
  sections: [
    {
      title: "Ma collaboration avec Batman",
      questions: [
        { id: "q1", text: "Je travaille avec Batman", type: "scale", options: FREQUENCY, comment: true },
        { id: "q2", text: "Je suis satisfait de ma collaboration avec Batman.", type: "scale", options: FOUR_POINTS, comment: true },
        { id: "q3", text: "Quand j'ai un problème je peux le confier à Batman et me reposer, l'esprit tranquille 🏝️", type: "scale", options: FOUR_POINTS, comment: true },
        { id: "q4", text: "Batman contribue à me faire grandir.", type: "scale", options: FOUR_POINTS, comment: true },
        { id: "q5", text: "Je recommande Batman à mes collègues.", type: "scale", options: FOUR_POINTS, comment: true },
      ],
    },
    {
      title: "Mon avis libre",
      questions: [
        { id: "q6", text: "Quel est le point faible de Batman ?", type: "text" },
        { id: "q7", text: "Quel est le point fort de Batman ?", type: "text" },
      ],
    },
  ],
};
