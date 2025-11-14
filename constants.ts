
import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    header: "FGV - Ag (Pref Canaã Carajás)/Serviços de Informática/2025",
    statement: "Considere verdadeira a seguinte declaração: \"Se eu acordo tarde, não faço desjejum.\" É correto concluir que",
    options: [
      "se eu não acordo tarde, faço desjejum.",
      "se eu não acordo tarde, também não faço desjejum.",
      "se eu faço o desjejum, então acordei tarde.",
      "se eu faço o desjejum, então não acordei tarde.",
      "se eu não faço o desjejum, então acordei tarde."
    ],
    answer: "D"
  },
  {
    id: 2,
    header: "FGV - Aux Gest (AgSUS)/AgSUS/2025",
    statement: "Professor Arquimedes disse a seus alunos que eles terão uma festa se na próxima prova a média da turma for pelo menos 90 ou ninguém deixar de entregar a Lista de Exercícios. Supondo que Professor Arquimedes cumpriu sua palavra, é correto concluir que",
    options: [
      "se os alunos não tiveram a festa, então a média da turma na prova foi menor do que 90 ou alguém não entregou a Lista de Exercícios.",
      "se os alunos não tiveram a festa, então a média da turma na prova foi menor do que 90 e alguém não entregou a Lista de Exercícios.",
      "se os alunos tiveram a festa, então a média da turma na prova foi pelo menos 90 ou ninguém deixou de entregar a Lista de Exercícios.",
      "se os alunos tiveram a festa, então a média da turma na prova foi pelo menos 90 e ninguém deixou de entregar a Lista de Exercícios.",
      "se os alunos tiveram a festa, então a média da turma na prova foi menor do que 90 ou alguém deixou de entregar a Lista de Exercícios."
    ],
    answer: "B"
  },
  {
    id: 3,
    header: "CEBRASPE (CESPE) - TFE (SEFAZ AC)/SEFAZ AC/2024",
    statement: "Assinale a opção em que é corretamente apresentada uma proposição que é logicamente equivalente à proposição “Se não há débito fiscal, então não há cobrança.”.",
    options: [
      "Há débito fiscal e há cobrança.",
      "Há débito fiscal ou não há cobrança.",
      "Não há débito fiscal ou não há cobrança.",
      "Não há débito fiscal e não há cobrança.",
      "Não há débito fiscal ou há cobrança."
    ],
    answer: "B"
  },
  {
    id: 4,
    header: "FGV - AFTM (Pref N Iguaçu)/Pref Nova Iguaçu/2024",
    statement: "A proposição \"Se hoje é domingo, então pelo menos uma padaria está fechada\" é logicamente equivalente a",
    options: [
      "\"Se todas as padarias estão abertas, então hoje não é domingo\".",
      "\"Se todas as padarias estão fechadas, então hoje não é domingo\".",
      "\"Se hoje não é domingo, então todas as padarias estão abertas\".",
      "\"Se hoje não é domingo, então todas as padarias estão fechadas\".",
      "\"Hoje é domingo e nenhuma padaria está fechada\"."
    ],
    answer: "A"
  },
  {
    id: 5,
    header: "FGV - Ana Proc (DATAPREV)/DATAPREV/2024",
    statement: "A proposição logicamente equivalente à proposição \"Se Cesar é fã de futebol então ele assiste a muitos jogos\" é",
    options: [
      "Cesar é fã de futebol e assiste a muitos jogos.",
      "Cesar gosta de futebol porque assiste a muitos jogos.",
      "Cesar gosta de assistir jogos por ser fã de futebol.",
      "Se Cesar não assiste a muitos jogos então ele não é fã de futebol.",
      "Se Cesar não é fã de futebol então ele não assiste a muitos jogos."
    ],
    answer: "D"
  },
  {
    id: 6,
    header: "FGV - AGP (Pref Vitória)/Administrador/2024",
    statement: "Considere a proposição condicional: \"Se bebe leite, não gosta de vinho\". Tal proposição é logicamente equivalente a",
    options: [
      "\"Não bebe leite ou não gosta de vinho\".",
      "\"Não bebe leite e não gosta de vinho\".",
      "\"Se não bebe leite, gosta de vinho\".",
      "\"Se não gosta de vinho, bebe leite\".",
      "\"Bebe leite ou gosta de vinho\"."
    ],
    answer: "A"
  },
  {
    id: 7,
    header: "FGV - AFRE MG/SEF MG/Auditoria e Fiscalização/2023",
    statement: "É dada a afirmativa: \"Se o cliente pagou então não é devedor.\" Para cada uma das três afirmativas a seguir, assinale \"V\" se a afirmativa for logicamente equivalente à afirmativa dada e \"F\" se a afirmativa não for logicamente equivalente à afirmativa dada. I. Se o cliente não pagou então é devedor. II. Se o cliente não é devedor então pagou. III. Se o cliente é devedor então não pagou. As afirmativas I, II e III são, respectivamente,",
    options: [
      "V, V e F.",
      "F, V e F.",
      "F, F e V.",
      "F, V e V.",
      "V, V e V."
    ],
    answer: "C"
  },
  {
    id: 8,
    header: "FGV - AT (AGENERSA)/AGENERSA/2023",
    statement: "Considere a afirmativa a seguir. \"Se não durmo, então tenho dor de cabeça.\" Analise, a seguir, três novas afirmativas: I. Se durmo, então não tenho dor de cabeça. II. Se tenho dor de cabeça, então não durmo. III. Se não tenho dor de cabeça, então durmo. Assinale a opção que indica a(s) afirmativa(s) que é(são) equivalente(s) à inicial.",
    options: [
      "I, apenas.",
      "II, apenas.",
      "III, apenas.",
      "I e II, apenas.",
      "I, II e III."
    ],
    answer: "C"
  },
  {
    id: 9,
    header: "FGV - Cabo (PM SP)/PM SP/2023",
    statement: "Considere a seguinte afirmação: \"Se todos os cidadãos contribuem, então o país melhora\". Ela apresenta a estrutura lógica p→q. Tal afirmação é logicamente equivalente a",
    options: [
      "\"Se nenhum cidadão contribui, então o país piora\".",
      "\"Se o país não melhora, então nem todo cidadão contribui\".",
      "\"Se algum cidadão não contribui, então o país não melhora\".",
      "\"Se o país piora, então algum cidadão não contribui\"."
    ],
    answer: "B"
  },
  {
    id: 10,
    header: "FGV - Of Prom (MPE SP)/MPE SP/2023",
    statement: "Considere a proposição: \"Se a TV não está ligada, então eu estou dormindo ou estou lendo\". Assinale a opção que descreve uma sentença logicamente equivalente à afirmação acima.",
    options: [
      "A TV não está ligada e eu estou acordado e não estou lendo.",
      "Se eu não estou dormindo e não estou lendo, então a TV está ligada.",
      "Se eu estou acordado ou não estou lendo, então a TV está ligada.",
      "Eu estou acordado e lendo se, e somente se, a TV está desligada.",
      "A TV está ligada e eu estou acordado ou não estou lendo."
    ],
    answer: "B"
  },
  {
    id: 11,
    header: "FGV - Ana (DPE RS)/Administrativa/Administração/2023",
    statement: "Sobre as condições de trabalho em uma empresa, o diretor afirmou: \"Se o ambiente é calmo, então o resultado não demora.\" Considere as três novas afirmações: I. Se o resultado não demora, então o ambiente é calmo. II. Se o ambiente não é calmo, então o resultado demora. III. Se o resultado demora, então o ambiente não é calmo. Dessas três novas afirmações, são equivalentes à afirmação do diretor:",
    options: [
      "somente I;",
      "somente II;",
      "somente III;",
      "somente II e III;",
      "I, II e III."
    ],
    answer: "C"
  },
  {
    id: 12,
    header: "FGV - GCM (Pref SJC)/Pref SJC/2023",
    statement: "Considere a seguinte proposição: Se estou de férias e é verão, então fico satisfeito. Essa proposição é equivalente a",
    options: [
      "Se não estou de férias e não é verão, então não fico satisfeito.",
      "Se não estou de férias ou não é verão, então não fico satisfeito.",
      "Se fico satisfeito, então estou de férias e é verão.",
      "Se fico satisfeito, então não estou de férias e não é verão.",
      "Se não fico satisfeito, então não estou de férias ou não é verão."
    ],
    answer: "E"
  },
  {
    id: 13,
    header: "FGV - PEB (SEE MG)/SEE MG/Arte/2023",
    statement: "Considere a proposição \"Se é domingo, eu acordo às 9 horas\". Essa proposição é logicamente equivalente a",
    options: [
      "\"Se não é domingo, eu acordo às 9h\".",
      "\"Se não é domingo, eu não acordo às 9h\".",
      "\"Se eu não acordo às 9h, não é domingo\".",
      "\"Se eu acordo às 9h, é domingo\"."
    ],
    answer: "C"
  },
  {
    id: 14,
    header: "FGV - AGAS (FHEMIG)/FHEMIG/Administrador/2023",
    statement: "A proposição \"Se eu passo em concurso público, não fico desempregado\" é logicamente equivalente a",
    options: [
      "\"Se eu não passo em concurso público, não fico desempregado.\"",
      "\"Se eu não passo em concurso público, fico desempregado.\"",
      "\"Eu passo em concurso público e não fico desempregado.\"",
      "\"Se eu fico desempregado, não passo em concurso público.\"",
      "\"Se eu não fico desempregado, não passo em concurso público.\""
    ],
    answer: "D"
  }
];
