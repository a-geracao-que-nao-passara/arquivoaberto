# Arquivo Aberto — versão inicial

Base de implementação do site Arquivo Aberto. O projeto é um site estático, com conteúdo versionado em arquivos e publicação exclusiva da branch de produção.

## Stack inicial

- Astro + TypeScript
- CSS próprio, sem framework visual
- Conteúdo em Markdown
- Geração estática
- Sem banco de dados, cadastro ou painel administrativo

A escolha privilegia páginas rápidas, HTML acessível, manutenção simples e conteúdo editorial versionado no Git.

## Requisitos

- Node.js 22 ou superior
- npm

## Executar localmente

```bash
npm install
npm run dev
```

Abra o endereço informado pelo Astro (normalmente http://localhost:4321).

## Validar e gerar a versão estática

```bash
npm run check
npm run build
npm run preview
```

A saída de produção é gerada em `dist/`.

## Publicação

O site é publicado no GitHub Pages por GitHub Actions, exclusivamente a partir da branch `main`. Pull requests executam validação e build, mas não publicam o site.

Endereço padrão: https://a-geracao-que-nao-passara.github.io/arquivoaberto/

O projeto usa `/arquivoaberto` como caminho-base para funcionar como GitHub Pages de repositório. Caso seja configurado um domínio próprio, o endereço e o caminho-base deverão ser ajustados.

## Estrutura

```text
src/
  components/       Componentes reutilizáveis
  content/artigos/  Artigos em Markdown
  data/             Dados estruturados da navegação e taxonomia
  layouts/          Layouts de página
  pages/            Rotas do site
  styles/           Tokens e estilos globais
public/
  marca/            Arquivos SVG da identidade visual
.github/
  workflows/        Automação de validação e publicação
```

## Ambientes e Git

Fluxo conceitual aprovado:

1. `development`: implementação e experimentação local.
2. `homologation`: revisão e validação local.
3. `main`: versão oficial publicada.

Somente `main` é conectada à publicação. Desenvolvimento e homologação não são publicados em servidores.

## Decisões já incorporadas

- Navegação orientada à descoberta: Explorar, Investigações, Documentos e Glossário.
- Sete áreas temáticas; a comparação entre afirmações institucionais e evidências é transversal.
- Tema claro, escuro e automático.
- Tipografia Inter para interface e Source Serif 4 para leitura editorial.
- Identificação pública coletiva: conteúdo não recebe assinatura individual.
- Português brasileiro (pt-BR) como único idioma do site.
- Layout responsivo e foco em acessibilidade.

## Próximas iterações

A base é intencionalmente pequena. Podemos evoluir diretamente no código, em ciclos curtos:

1. Ajustar a home e os componentes conforme a identidade visual.
2. Implementar o modelo de conteúdo e páginas de artigo.
3. Criar páginas de áreas, categorias, documentos e verbetes.
4. Adicionar busca, filtros, referências e histórico editorial.

Não há conteúdo factual de pesquisa publicado nesta versão inicial; os textos de interface são institucionais e estruturais.
