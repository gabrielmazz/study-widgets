# Study Widgets

Pequenos simuladores em HTML, CSS e JavaScript para estudar Git, GitHub, SSH e permissões Linux. Cada módulo funciona de forma independente e pode ser incorporado em uma página do Notion.

## Laboratórios

- `git-conflicts/` — Current, Incoming, Both, edição manual e contexto de merge ou rebase.
- `git-branches/` — checkout, criação de branches e novos commits.
- `git-rebase/` — comparação entre merge, rebase e cherry-pick.
- `git-staging/` — working tree, staging, commit, push e pull.
- `ssh-authentication/` — geração e uso didático de chaves SSH.
- `linux-permissions/` — calculadora interativa de permissões simbólicas e octais.

## Publicar no GitHub Pages

No repositório, abra **Settings → Pages**, escolha **Deploy from a branch**, selecione `main` e `/ (root)`, e salve. O arquivo `.nojekyll` mantém a publicação de arquivos estáticos direta.

## Incorporar no Notion

No Notion, digite `/embed`, escolha **Embed** e cole o endereço do laboratório desejado. Ajuste a altura do bloco para caber no conteúdo.

Quando o Pages estiver publicado, os endereços serão:

- `https://gabrielmazz.github.io/study-widgets/`
- `https://gabrielmazz.github.io/study-widgets/git-conflicts/`
- `https://gabrielmazz.github.io/study-widgets/git-branches/`
- `https://gabrielmazz.github.io/study-widgets/git-rebase/`
- `https://gabrielmazz.github.io/study-widgets/git-staging/`
- `https://gabrielmazz.github.io/study-widgets/ssh-authentication/`
- `https://gabrielmazz.github.io/study-widgets/linux-permissions/`

## Desenvolvimento

Não há dependências, build ou chamadas a serviços externos. Abra `index.html` localmente ou publique o conteúdo deste diretório em um host estático.

