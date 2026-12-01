# AI-3D-EVOLUTION

Plataforma de agentes para criação, inspeção e evolução assistida de ativos 3D.

> **Estado:** fundação do projeto. A estrutura inicial documenta a arquitetura e estabelece contratos; integrações de modelos e execução GPU serão habilitadas por etapas e só serão marcadas como funcionais após testes reais.

## Objetivo

Construir um estúdio de criação 3D orientado por agentes, capaz de transformar instruções em ativos 3D e conduzir um fluxo verificável de:

1. interpretação do pedido e planejamento;
2. escolha de modelos e ferramentas adequados;
3. geração ou edição de geometria;
4. materiais, UVs, rigging e animação quando aplicáveis;
5. validação visual e técnica;
6. exportação e entrega dos arquivos.

## Arquitetura

- **Control plane:** aplicação web e API hospedadas na Vercel.
- **Agent runtime:** agentes duráveis, ferramentas tipadas e skills versionadas.
- **GPU workers:** serviços externos para inferência pesada (não executar geração 3D pesada em funções serverless).
- **Storage:** armazenamento de objetos para modelos, renders e artefatos.
- **Registry:** catálogo de modelos, provedores, engines e skills com estado de validação.
- **Evaluation:** testes automatizados e benchmarks antes de promover mudanças.

Veja [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/ROADMAP.md](docs/ROADMAP.md) e [docs/SECURITY.md](docs/SECURITY.md).

## Princípios

- Cloud-first: geração pesada acontece em workers GPU remotos.
- Provider-agnostic: provedores são adaptadores substituíveis.
- Honest status: nunca declarar uma integração funcional sem teste.
- Reproducibility: registrar versão do modelo, parâmetros, seed e artefatos.
- Safe evolution: pesquisa e geração de skills passam por sandbox, avaliação e aprovação antes de publicação.
- Cost-aware: estimar custo e exigir configuração explícita antes de ativar serviços pagos.

## Começar

Requisitos: Node.js 22+ e npm.

```bash
npm install
npm run dev
```

A aplicação inicial e as rotas de API serão ampliadas conforme o runtime de agentes e os provedores forem integrados.

## Configuração

Copie `.env.example` para `.env.local` e preencha apenas os serviços que decidir conectar. Nunca envie segredos ao Git.

## Estado atual

| Componente | Estado |
|---|---|
| Repositório e documentação base | Inicializados |
| Aplicação web/API | Fundação inicial |
| Runtime de agentes | A integrar após validação da versão do framework |
| Modelos 3D e workers GPU | Não conectados |
| Storage e banco de dados | Não conectados |
| Avaliações e evolução de skills | Especificação inicial |

## Licença

Ainda não definida. A licença será escolhida antes de publicar código derivado ou distribuir o sistema.
