export interface Tip {
  title: string;
  content: string[];
}

export const TIPS: Tip[] = [
  {
    title: 'GERAL',
    content: ['Equivalência = mesma verdade; Negação = valor oposto. Não confundir.'],
  },
  {
    title: 'CONDICIONAL (P → Q)',
    content: [
      'Contrapositiva: ¬Q → ¬P. Macete: "Inverte e nega" / "Volta negando".',
      'Transformação em OU: ¬P ∨ Q. Macete: "NE-OU-MA" (nega P, troca por OU, mantém Q).',
      'Recíproca (Q → P) e inversa (¬P → ¬Q) não são equivalentes.',
    ],
  },
  {
    title: 'DISJUNÇÃO (A ∨ B)',
    content: [
      'A ∨ B ⇔ (¬A → B)',
      'A ∨ B ⇔ (¬B → A)',
      'Macete: "nega uma e vira se... então".',
    ],
  },
  {
    title: 'LEIS DE DE MORGAN (negação de E / OU)',
    content: [
      '¬(P ∧ Q) ⇔ (¬P ∨ ¬Q). Macete: "NEGA-NEGA-OU".',
      '¬(P ∨ Q) ⇔ (¬P ∧ ¬Q). Macete: "NEGA-NEGA-E" (pense em "NEM... NEM").',
    ],
  },
  {
    title: 'NEGAÇÃO DA CONDICIONAL',
    content: ['Negação de P→Q é P ∧ ¬Q. Única forma de ser falsa é P verdadeiro e Q falso.'],
  },
  {
    title: 'NEGAÇÃO/CONTRAPOSITIVA COM CONECTIVOS COMPOSTOS',
    content: [
      'Ex.: (A ∧ B) → (C v D)',
      'Contrapositiva: ¬(C ∨ D) → ¬(A ∧ B)',
      'Aplicando De Morgan: (¬C ∧ ¬D) → (¬A ∨ ¬B)',
    ],
  },
];