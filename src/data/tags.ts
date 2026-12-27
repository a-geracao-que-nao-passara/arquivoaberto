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
        title: "Watch Tower recebeu recursos de um trust com investimentos em tabaco e defesa",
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
        title: "Watch Tower recebeu recursos de um trust com investimentos em tabaco e defesa",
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
        title: "Watch Tower recebeu recursos de um trust com investimentos em tabaco e defesa",
        summary:
          "Formulários fiscais registram posições da Henrietta M. Riley Trust em empresas relacionadas à indústria de defesa em exercícios específicos.",
        href: "investigacoes/henrietta-m-riley-trust/",
      },
    ],
  },
];
