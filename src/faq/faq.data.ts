export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export const FAQ_DATA: FaqItem[] = [
  {
    id: 1,
    question: 'Comment réinitialiser mon mot de passe ?',
    answer: 'Cliquez sur "Mot de passe oublié" sur la page de connexion et suivez les instructions.'
  },
  {
    id: 2,
    question: 'Comment contacter le support ?',
    answer: 'Vous pouvez contacter le support par email à support@exemple.com.'
  },
  {
    id: 3,
    question: 'Mon compte est bloqué, que faire ?',
    answer: 'Veuillez contacter le support afin que nous puissions vérifier votre compte.'
  },
   {
    id: 4,
    question: 'j ai oublié mon mot de passe', // normalisé, pas d’accent ni apostrophe
    answer: 'Cliquez sur "Mot de passe oublié" sur la page de connexion et suivez les instructions.'
  },
];
