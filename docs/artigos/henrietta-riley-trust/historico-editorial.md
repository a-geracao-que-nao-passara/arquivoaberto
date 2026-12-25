# Histórico editorial — Henrietta M. Riley Trust

Este arquivo registra a evolução da investigação e das decisões editoriais. Não substitui o histórico de commits do Git.

## 25/12/2026 — Marco 0: concepção e primeira minuta

- Criada a minuta editorial `minuta-v0.1.md`.
- Tema: relação financeira entre a Henrietta M. Riley Trust e a Watch Tower, com foco em distribuições, administração fiduciária e investimentos históricos.
- A minuta foi preservada como documento original de concepção. Não deve ser sobrescrita; revisões futuras devem criar novas versões.

## 25/12/2026 — Marco 1: auditoria pública inicial

Foram adicionados:
- `inventario-de-fontes.md`: catálogo de documentos e fontes, com identificadores AA-HMR.
- `auditoria-documental-v0.1.md`: conferência inicial de formulários fiscais, distribuições, natureza da relação e lacunas.
- `reconstrucao-carteiras-v0.1.md`: posições identificadas, valores e distinção entre carteira de encerramento e movimentações.
- `contraditorio-v0.1.md`: publicações institucionais consultadas, ausência de resposta específica localizada e perguntas a serem encaminhadas futuramente.

### Achados incorporados à documentação

1. O Form 990 do exercício 2004–2005 registra US$ 1.771.732 de suporte à Watch Tower.
2. O mesmo formulário registra US$ 1.890.754 em aluguéis brutos descritos como royalties de óleo e gás, US$ 1.511.412 de renda líquida de aluguéis e US$ 1.613.009 de receita total.
3. O demonstrativo de títulos do exercício 2004–2005 registra, a custo, US$ 875.916 em ações corporativas, US$ 251.814 em títulos corporativos, US$ 613.400 em fundos mútuos e US$ 100.848 em títulos do governo dos EUA.
4. Os exercícios 2005–2006 e 2006–2007 ainda não foram recuperados em cópia pública acessível e conferida. Referências secundárias a L-3 Communications, General Electric, United Technologies e Armor Holdings permanecem como pistas, não como fatos confirmados.
5. Referências secundárias indicam possíveis operações com Raytheon e Reynolds American em 2007–2008; não devem ser publicadas como fatos até conferência dos extratos originais.
6. O catálogo distingue documentos fiscais primários de cópias hospedadas por terceiros e de compilações/reportagens secundárias.

### Diretriz editorial desta fase

O artigo pode evoluir com base exclusivamente em fontes públicas disponíveis. Não é pré-condição para publicação obter documentos adicionais da Comerica ou uma resposta da Watch Tower. Eventuais pedidos formais e respostas institucionais serão uma etapa posterior, incorporada em nova versão se ocorrerem.

### Pendências abertas

- Recuperar e conferir formulários e anexos dos exercícios encerrados em abril de 2006 e abril de 2007.
- Completar a transcrição do anexo de movimentações de investimentos do exercício 2004–2005.
- Confirmar posições intermediárias citadas apenas por fontes secundárias.
- Manter separadas as posições de carteira no encerramento e as operações de compra/venda durante o exercício.
- Preparar, em etapa posterior e sem bloquear a redação, pedido documental à Comerica e pedido de posicionamento à Watch Tower.


## 25/12/2026 — Marco 2: consolidação analítica v0.2

- Criado `analise-consolidada-v0.2.md`, reunindo a relação formal de apoio, as distribuições identificadas, a reconstrução parcial das carteiras, as evidências sobre tabaco e defesa, as lacunas sobre hemoderivados, o contraditório e as limitações.
- Mantida a distinção entre posições no encerramento do exercício e movimentações de compra/venda durante o período.
- Incorporado o exercício 2004–2005, com ressalva sobre a cópia hospedada no Scribd e a extração parcialmente corrompida do anexo de vendas.
- Corrigido o subtotal de posições identificadas em empresas de defesa no exercício 2015–2016 para US$ 40.768, incluindo Raytheon.
- O inventário recebeu as referências AA-HMR-019 a AA-HMR-021, classificadas como extrato reproduzido por terceiro e pistas secundárias. URLs específicas não verificadas não foram transformadas em links.
- Nenhuma página Astro foi criada ou alterada nesta etapa. A minuta v0.1 e os documentos históricos foram preservados.


## 25/12/2026 — Marco 3: primeira página editorial

- Criada a página Astro `src/pages/investigacoes/henrietta-m-riley-trust.astro`, com estrutura de investigação documental, resumo dos achados, pergunta e método, contexto fiduciário, distribuições, posições de carteira, limitações, contraditório, conclusão e referências.
- Adicionada a investigação ao índice público `src/pages/investigacoes/index.astro`.
- A redação preserva as distinções entre apoio financeiro e propriedade dos ativos, entre posições de carteira e movimentações, e entre evidências confirmadas e pistas não validadas.
- A página não afirma que a Watch Tower controlava os investimentos nem que houve pedido formal de posicionamento; registra expressamente que o contato ainda não foi enviado.
- A publicação foi criada na branch `content/investigacao-henrietta-riley-trust`; não houve alteração direta na branch de produção.
- Próxima verificação: executar `npm run check` e `npm run build` no ambiente do projeto, revisar visualmente os breakpoints e validar os links e a navegação antes de integrar à produção.


## 25/12/2026 — Marco 4: revisão de clareza e hierarquia editorial

- Encurtado o título e reescrita a descrição para explicitar desde a chamada que a Watch Tower recebeu recursos de um trust cuja carteira incluía ações de empresas de tabaco e do setor de defesa.
- Reestruturada a síntese inicial em linguagem acessível, destacando separadamente o recebimento de recursos, os investimentos em tabaco e defesa e a ausência de comprovação de investimento em sangue/hemoderivados.
- Explicitado que os documentos não demonstram que as transferências vieram diretamente da venda ou do rendimento dessas ações específicas, nem que a Watch Tower controlava a carteira.
- Substituída a expressão técnica “posições de carteira” por formulações como “ações que o trust mantinha” e explicado o termo *supported organization*.
- Adicionadas classificações públicas de relevância temática (Específica) e relevância pública (Relevante), com justificativas; prioridade editorial permanece interna.
- Destacados visualmente o tipo editorial Investigação, o resumo inicial e a conclusão em linguagem simples.
- Agrupadas as fontes por natureza: registros fiscais e financeiros, publicações institucionais e referência ainda não validada.
- Removida a identificação genérica da equipe editorial nos metadados.
- Os chips de área e tipo editorial apontam para as listagens existentes. O índice de tags individuais ainda não está implementado e não foi simulado com links inexistentes.


## 25/12/2026 — Marco 5: recursos de leitura acessível e navegação por evidências

- Reduzidas as tags exibidas no cabeçalho para Investigação, Finanças, Investimentos, Tabaco e Indústria de defesa; removida a tag de posicionamento institucional/contraditório.
- Adicionados popovers explicativos para termos técnicos ou pouco familiares: trust, trustee, supported organization, probate administration e Form 990; incluída explicação contextual sobre quantidade de ações.
- As classificações de relevância temática e relevância pública passaram a abrir explicações sob demanda, com fundo de destaque para a faixa de metadados. O parágrafo explicativo permanente foi removido.
- Título e descrição passaram a ocupar a largura disponível e foram centralizados para corrigir a composição visual observada no screenshot.
- A palavra “Sim” na resposta principal recebeu destaque vermelho, sem alterar o conteúdo da afirmação.
- A seção de indústria de defesa ganhou explicação direta sobre fabricantes e fornecedores de equipamentos militares, uso por forças armadas e emprego desses produtos em conflitos, mantendo a ressalva sobre atividades civis das empresas.
- Inseridos ícones de acesso rápido às fontes junto a afirmações selecionadas.
- O grupo de referências foi renomeado para “Publicações da Torre de Vigia”.


## 25/12/2026 — Marco 6: distinção entre ensinamento institucional, evidência e contraditório

- Acrescentado ao cabeçalho o estado do contraditório: “manifestação específica não localizada”, com acesso direto à seção correspondente. A redação não sugere que a organização tenha sido formalmente contatada; o texto esclarece que o pedido ainda não foi enviado.
- Ajustado o título da síntese inicial para uma pergunta clara e sem construção ambígua.
- Os ícones de citação junto às afirmações passaram a abrir diretamente as páginas ou cópias digitais das fontes em nova aba. As referências completas ao final continuam preservadas.
- A seção “Fontes e documentos consultados” passou a ficar recolhida por padrão e pode ser expandida pelo leitor.
- Criada a seção transversal “O que a organização afirma × o que as evidências mostram”, conforme o blueprint de arquitetura da informação. Ela compara orientações publicadas sobre emprego relacionado ao tabaco, porte de armas e neutralidade com os registros financeiros do trust.
- A comparação explicita que as orientações institucionais consultadas tratam principalmente de emprego e conduta pessoal; não foi localizada nelas uma regra específica para investimentos de um trust administrado por terceiro. A investigação aponta uma questão legítima para esclarecimento, mas não afirma contradição normativa comprovada nem controle da carteira pela Watch Tower.
- Renumeradas as seções seguintes para acomodar a nova comparação.
- Corrigida a explicação dos formulários: Form 990 e Form 990-PF agora são apresentados separadamente, cada um com seu ícone de informação após o termo correspondente. O segundo é identificado como declaração específica de fundações privadas nos Estados Unidos.


## 25/12/2026 — Marco 7: ajustes finais de leitura e navegação

- Reformulada a pergunta do resumo para uma pergunta de resposta binária: “A Watch Tower recebeu recursos desse trust?”. A resposta começa com “Sim.” e explica, em seguida, tanto as distribuições à organização quanto os investimentos mantidos pelo trust.
- No cabeçalho, o contraditório foi resumido para “não encontrado” e o período documental foi movido para depois desse status.
- Ampliada a largura do cabeçalho e do corpo do artigo para remover limites estreitos herdados dos estilos de página e do grid de conteúdo; a descrição permanece alinhada à esquerda.
- Revisado o sumário lateral para refletir a ordem e os títulos das seções atuais, incluindo a comparação entre ensinamentos institucionais e evidências.
- Revisados os ícones de informação no texto: removidos rótulos como “O que significa?” e “O que isso quer dizer?”, mantendo apenas o ícone imediatamente após o termo explicado, em linha com o texto. As explicações continuam disponíveis ao abrir o ícone.

## 25/12/2026 — Marco 8: links da comunidade e correção dos ícones inline

- Criada a seção recolhível “Discussões e links da comunidade”, posicionada após “Fontes e documentos consultados”.
- A seção reúne três discussões do Reddit, um vídeo do YouTube e um artigo independente de contexto geral. Os materiais são identificados como conteúdo de terceiros, com indicação de idioma e ressalvas sobre opiniões e alegações não verificadas.
- A seção foi adicionada também ao sumário lateral. Sua finalidade é dar acesso ao debate público sem confundir discussões comunitárias com fontes documentais da investigação.
- Corrigido o estilo de `.term-with-tip`: uma regra posterior estava sobrescrevendo o `white-space: nowrap`, permitindo que o navegador quebrasse a linha entre o termo e seu ícone de informação. A regra final agora mantém termo e ícone no mesmo conjunto inline; os popups continuam com texto normal e quebrável.

## 25/12/2026 — Marco 9: correção estrutural dos tooltips e novo vídeo comunitário

- Adicionado à seção de links comunitários o vídeo indicado pelo usuário: https://www.youtube.com/watch?v=kKozgVKCosA. Como os metadados do vídeo não puderam ser recuperados, o item foi identificado de forma neutra, sem atribuir título, autoria ou conteúdo não verificados.
- Analisado o HAR fornecido. A inspeção do HTML efetivamente entregue pelo Astro mostrou que os elementos `<details class="inline-tip">` eram irmãos do parágrafo, não filhos dele: cada tooltip continha um `<p>` aninhado dentro do parágrafo externo. Essa estrutura HTML inválida fazia o navegador encerrar o parágrafo antes do ícone, movendo-o para a linha seguinte. Portanto, o problema não era apenas de `white-space` ou alinhamento CSS.
- Corrigida a estrutura dos três tooltips: o conteúdo explicativo interno passou de `<p>` para `<span class="tip-text">`, preservando o elemento de bloco visual via CSS e eliminando o parágrafo aninhado inválido. O `<details>` permanece inline ao lado do termo.

## 25/12/2026 — Marco 9: modais de contexto e ícones inline nativos

- O texto introdutório de “Fontes e documentos consultados” foi movido para um modal nativo, aberto por um botão dentro da seção. A lista de referências permanece recolhível e inalterada.
- O texto introdutório de “Discussões e links da comunidade” também foi movido para modal, mantendo os grupos de links no disclosure recolhível.
- Os sete ícones de informação foram reimplementados sem `<details>`: agora usam um conjunto de elementos inline (`span`, `button` e `span`), com explicação exibida por foco ou hover. Isso evita que o parser HTML/Astro encerre parágrafos antes do ícone, problema confirmado no HAR anterior.
- O vídeo do canal Betelita Oficial foi identificado com o título fornecido pelo usuário e recebeu uma descrição neutra, sem atribuir ao vídeo conclusões não verificadas.

## 25/12/2026 — Marco 9: revisão pré-publicação e conferência de fontes

- Conferido diretamente o Form 990 de 2008–2009: a Schedule I, Part II lista US$ 2.847.995 como concessão em dinheiro (*cash grant*) à Watch Tower; a Part IV informa que os recursos se destinavam ao fundo operacional geral. O mesmo valor aparece na Part III como despesa de serviço de programa. A redação pública e a análise interna foram corrigidas para refletir essa classificação explícita.
- Corrigidos os links das publicações institucionais de 1974 e neutralidade: ambos agora apontam para páginas oficiais em português brasileiro.
- A lista de fontes separa publicações da Torre de Vigia do canal de contato institucional.
- Revisados os links comunitários: substituído um link Reddit não validado; explicitadas as alegações não comprovadas do tópico sobre Raytheon/Boeing; contextualizada a hipótese especulativa do tópico sobre Pfizer/J&J; acrescentada ressalva sobre formulações de propriedade no artigo JWfacts.
- Os popovers de informação passaram a usar contêiner inline posicionado, abertura por clique, fechamento ao clicar fora ou pressionar Escape e atualização de `aria-expanded`.
- Incluída citação direta do formulário de 2011–2012 junto à afirmação sobre o setor de saúde.
- A revisão ainda registra uma pendência de navegação: as tags temáticas Tabaco e Indústria de defesa apontam para a listagem geral de investigações, pois páginas de listagem filtrada por tag ainda não existem. Não criar destinos fictícios.

- Ajustado o título para “Watch Tower recebeu recursos de um trust com investimentos em tabaco e defesa”, corrigindo a construção sem artigo e mantendo a mensagem principal.

- Acrescentada publicação oficial em português sobre a não participação em guerras, para que a comparação institucional não dependa de uma página em inglês e distinga neutralidade política de não participação em conflitos.
- A área “Finanças e patrimônio” agora lista a investigação inicial; os chips de Finanças e Investimentos passam a conduzir a uma página de área que efetivamente apresenta o conteúdo.

- A seção comparativa foi refinada para registrar que a publicação de 1974 também trata de comerciantes que controlam diretamente estoques de tabaco, distinguindo essa situação de participações acionárias passivas em um trust.
- A conclusão e a apresentação do contraditório agora distinguem expressamente emprego, atividade comercial sob controle direto e investimento passivo administrado por terceiro.

- O resumo visual passou a destacar o repasse em dinheiro de US$ 2.847.995 registrado no exercício 2008–2009, com ligação direta ao Form 990. A escolha substitui o exemplo anterior de US$ 1.771.732 em 2004–2005 por ser o maior repasse em dinheiro claramente identificado nos formulários examinados.

- Os sete acionadores de informação agora relacionam explicitamente cada botão ao conteúdo explicativo por `aria-controls` e `aria-describedby`, complementando o estado `aria-expanded` atualizado por clique.
