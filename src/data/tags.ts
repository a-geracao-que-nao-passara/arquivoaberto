export interface ContentTag {
  slug: string;
  name: string;
  description: string;
  articles: {
    title: string;
    summary: string;
    href: string;
  }[];
}

/**
 * Tags públicas do acervo.
 * Toda tag precisa ter descrição editorial e ao menos um conteúdo publicado.
 */
export const tags: ContentTag[] = [
  {
    slug: "investimentos",
    name: "Investimentos",
    description:
      "Conteúdos que examinam aplicações financeiras, composição de carteiras e participação em ativos, distinguindo a propriedade dos recursos, a administração dos investimentos e os beneficiários de eventuais distribuições.",
    articles: [
      {
        title: "Watch Tower recebeu recursos de um fundo que investia em tabaco e armamentos",
        summary:
          "Registros fiscais da Henrietta M. Riley Trust documentam distribuições à Watch Tower e posições históricas em empresas de diferentes setores.",
        href: "investigacoes/henrietta-m-riley-trust/",
      },
    ],
  },
  {
    slug: "tabaco",
    name: "Tabaco",
    description:
      "Conteúdos relacionados à indústria do tabaco, às empresas que atuam nesse mercado e à análise de documentos que registram relações financeiras ou posições de investimento nesse setor.",
    articles: [
      {
        title: "Watch Tower recebeu recursos de um fundo que investia em tabaco e armamentos",
        summary:
          "A investigação identifica uma posição em ações da Philip Morris International na carteira da Henrietta M. Riley Trust, sem atribuir automaticamente esses investimentos à Watch Tower.",
        href: "investigacoes/henrietta-m-riley-trust/",
      },
    ],
  },
  {
    slug: "industria-de-defesa",
    name: "Indústria de defesa",
    description:
      "Conteúdos sobre empresas que fornecem equipamentos, tecnologias e serviços para atividades militares, bem como registros documentais de investimentos ou relações financeiras com esse setor.",
    articles: [
      {
        title: "Watch Tower recebeu recursos de um fundo que investia em tabaco e armamentos",
        summary:
          "Formulários fiscais registram posições da Henrietta M. Riley Trust em empresas relacionadas à indústria de defesa em exercícios específicos.",
        href: "investigacoes/henrietta-m-riley-trust/",
      },
    ],
  },
  {
    slug: "desassociacao",
    name: "Desassociação",
    description:
      "Conteúdos sobre a disciplina congregacional anteriormente conhecida como desassociação, atualmente denominada pela organização remoção da congregação, e suas implicações para vínculos sociais e familiares.",
    articles: [
      {
        title: "Quando alguém deixa as Testemunhas de Jeová, por que amigos e familiares podem se afastar?",
        summary:
          "Examina as orientações sobre pessoas removidas da congregação, a distinção entre remoção, dissociação e inatividade e as mudanças publicadas em 2024.",
        href: "investigacoes/ostracismo-desassociacao/",
      },
    ],
  },
  {
    slug: "ostracismo",
    name: "Ostracismo",
    description:
      "Conteúdos sobre exclusão social, afastamento de vínculos e consequências para pertencimento, identidade e redes de apoio, com atenção às evidências e aos limites das pesquisas.",
    articles: [
      {
        title: "Quando alguém deixa as Testemunhas de Jeová, por que amigos e familiares podem se afastar?",
        summary:
          "Apresenta pesquisas acadêmicas sobre experiências de ostracismo entre ex-membros e distingue relatos qualitativos de conclusões que exigiriam dados representativos.",
        href: "investigacoes/ostracismo-desassociacao/",
      },
    ],
  },
];
