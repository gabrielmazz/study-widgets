# Study Widgets

Repositório de simuladores estáticos em HTML, CSS e JavaScript para estudar desenvolvimento. Os conteúdos ficam separados por assunto para facilitar a navegação e a inclusão de novos módulos.

## Organização

- `git/` — cinco simuladores sobre conflitos, branches, integração de histórico e staging.
- `ssh/` — autenticação por chaves SSH.
- `linux/` — permissões de arquivos e comandos chmod.
- `assets/` — estilos e interações compartilhados pelos módulos.

Cada módulo tem uma página inicial própria e cada simulador possui seu próprio `index.html`. Não há dependências, build ou chamadas a serviços externos.

## Incorporar no Notion

No Notion, digite `/embed`, escolha **Embed** e cole o endereço do simulador desejado. Ajuste a altura do bloco conforme necessário.

### Módulos

- [Git](https://gabrielmazz.github.io/study-widgets/git/)
- [SSH](https://gabrielmazz.github.io/study-widgets/ssh/)
- [Linux](https://gabrielmazz.github.io/study-widgets/linux/)

### Simuladores

- [Resolver conflitos](https://gabrielmazz.github.io/study-widgets/git/git-conflicts/)
- [Branches e commits](https://gabrielmazz.github.io/study-widgets/git/git-branches/)
- [Criar branches em desenho](https://gabrielmazz.github.io/study-widgets/git/git-branch-creation/)
- [Merge, rebase e cherry-pick](https://gabrielmazz.github.io/study-widgets/git/git-rebase/)
- [Área de preparo](https://gabrielmazz.github.io/study-widgets/git/git-staging/)
- [Autenticação SSH](https://gabrielmazz.github.io/study-widgets/ssh/ssh-authentication/)
- [Permissões Linux](https://gabrielmazz.github.io/study-widgets/linux/linux-permissions/)

## Publicação

O GitHub Pages publica o conteúdo de `main` a partir da raiz. Para adicionar um módulo, crie sua pasta temática, inclua uma página de entrada e ligue os simuladores à página inicial.
