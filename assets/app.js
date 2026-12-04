const app = document.querySelector('#app');
const page = app?.dataset.page || 'home';
const homeHref = app?.dataset.home || './';
const backHref = app?.dataset.back || homeHref;
const categories = [
  ['git','01','⑂','Git','Cinco simuladores para praticar branches, conflitos, histórico e fluxo de trabalho.','5 laboratórios'],
  ['ssh','02','⌁','SSH','Entenda chaves e autenticação segura para acessar repositórios.','1 laboratório'],
  ['linux','03','rwx','Linux','Explore permissões de arquivos e comandos chmod.','1 laboratório'],
];
const modules = {
  git: [
    ['git-conflicts','01','≋','Resolver conflitos','Compare o que já estava no ramo com o que está chegando.'],
    ['git-branches','02','⑂','Branches e commits','Troque de ramo, crie uma linha de trabalho e faça commits.'],
    ['git-rebase','03','↗','Merge, rebase e cherry-pick','Veja como cada operação organiza o histórico.'],
    ['git-staging','04','▣','Área de preparo','Escolha arquivos, prepare um commit e sincronize o remoto.'],
    ['git-branch-creation','05','⑂','Criar branches em desenho','Veja ramos nascerem, ganharem commits e serem integrados num histórico visual.'],
  ],
  ssh: [
    ['ssh-authentication','01','⌁','Autenticação SSH','Entenda o caminho da chave pública e da chave privada.'],
  ],
  linux: [
    ['linux-permissions','01','rwx','Permissões Linux','Monte permissões e descubra o valor octal do chmod.'],
  ],
};
const categoryInfo = {
  git: ['Git · módulo de estudo','Git','Branches, conflitos, histórico e fluxo de trabalho. Escolha uma prática para explorar o que acontece em cada operação.'],
  ssh: ['SSH · módulo de estudo','SSH','Veja como as chaves SSH permitem autenticar sua conexão sem enviar a chave privada.'],
  linux: ['Linux · módulo de estudo','Linux','Pratique permissões de arquivos e entenda como cada valor se transforma em chmod.'],
};const info = {
  'git-conflicts':['Git · resolução','Quem escreveu cada lado?','Um conflito aparece quando duas alterações disputam o mesmo trecho. Separe os lados, escolha o resultado e veja como merge e rebase mudam os rótulos.','Leia de cima para baixo','<ul><li><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> abre o lado atual.</li><li><code>=======</code> divide as versões.</li><li><code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code> fecha o lado recebido.</li></ul><p class="callout">Depois de resolver, marque o arquivo como resolvido e conclua a operação.</p>'],
  'git-branches':['Git · linhas de trabalho','Uma branch é um ponteiro móvel.','Branches permitem trabalhar em uma linha separada sem apagar o histórico existente. Troque de ramo, crie outra ou registre um commit.','Pense em ponteiros','<ul><li>Uma branch aponta para o commit mais recente dela.</li><li><code>HEAD</code> indica a branch ativa.</li><li>Um commit novo avança o ponteiro atual.</li></ul><p class="callout">Crie <code>feature/login</code> e alterne entre ela e <code>main</code>.</p>'],
  'git-branch-creation':['Git · grafo visual','Veja branches nascerem no histórico.','Crie branches, troque o HEAD, registre commits e integre linhas de trabalho. O desenho mostra quais commits compartilham base e como cada ponteiro avança.','Uma branch é um nome que aponta para commit.','<ul><li><code>git branch nome</code> cria um ponteiro no commit indicado.</li><li><code>git switch nome</code> muda o <code>HEAD</code>; criar branch não troca o ramo atual.</li><li>Um commit avança apenas a branch ativa.</li><li>Merge cria um commit com dois pais.</li></ul><p class="callout">As linhas coloridas seguem o modelo enviado como referência: main, develop, feature e hotfix.</p>'],
  'git-rebase':['Git · integrar histórico','Mesmo código, histórias diferentes.','Merge, rebase e cherry-pick integram trabalho de maneiras distintas. Selecione uma operação e acompanhe o que acontece com os commits.','Qual escolher?','<ul><li><strong>Merge:</strong> preserva os dois históricos e cria um commit de integração.</li><li><strong>Rebase:</strong> reaplica commits sobre uma base nova; os identificadores mudam.</li><li><strong>Cherry-pick:</strong> copia um commit específico.</li></ul><p class="callout">Evite reescrever commits que outras pessoas já usam.</p>'],
  'git-staging':['Git · ciclo de mudanças','Você escolhe o que entra no commit.','O Git separa arquivos modificados da área de preparo. Marque apenas o que quer incluir; depois faça commit e simule a sincronização com o remoto.','Quatro lugares','<ul><li><strong>Working tree:</strong> arquivos editados.</li><li><strong>Staging:</strong> mudanças selecionadas.</li><li><strong>Local:</strong> commits registrados.</li><li><strong>Origin:</strong> histórico publicado no remoto.</li></ul><p class="callout"><code>git add</code> prepara; <code>git commit</code> registra; <code>git push</code> envia.</p>'],
  'ssh-authentication':['SSH · autenticação por chave','A pública circula. A privada fica com você.','O GitHub confirma sua identidade usando um par de chaves. Percorra as etapas e veja o que seu computador envia — e o que nunca deve sair dele.','Guarde a chave privada','<ul><li><code>id_ed25519</code> é privada: mantenha-a no computador.</li><li><code>id_ed25519.pub</code> é pública: essa vai para sua conta.</li><li>Uma frase secreta protege a chave privada.</li></ul><p class="callout">O SSH prova que você possui a chave sem enviá-la ao GitHub.</p>'],
  'linux-permissions':['Linux · acesso a arquivos','Monte o rwx e leia o número do chmod.','Cada grupo recebe permissões de leitura, escrita e execução. Marque os acessos para proprietário, grupo e outros; o valor octal aparece ao lado.','Some os valores','<ul><li><strong>r</strong> vale 4 — ler o conteúdo.</li><li><strong>w</strong> vale 2 — alterar o conteúdo.</li><li><strong>x</strong> vale 1 — executar ou atravessar o diretório.</li></ul><p class="callout">Em diretórios, <code>x</code> permite acessar itens pelo nome.</p>'],
};
let model = {};
const esc = (v) => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function header() {
  const isHub = page.endsWith('-hub');
  const sideLink = page === 'home' ? '' : '<a class="quiet-link" href="' + (isHub ? homeHref : backHref) + '">' + (isHub ? 'Início' : 'Módulo') + '</a>';
  return '<header class="site-header"><a class="brand" href="' + homeHref + '" aria-label="Study Widgets, início"><span class="brand-mark">sw</span><span>study widgets<small>caderno de tecnologia</small></span></a><div class="header-actions">' + sideLink + '<button class="theme-button" data-action="theme" type="button">◐ <span>Tema</span></button></div></header>';
}
function footer() { return '<footer class="site-footer"><span>Feito para aprender fazendo.</span><span>Git · GitHub · SSH · Linux</span></footer>'; }
function home() {
  const cards = categories.map(function(c) {
    return '<a class="widget-card" href="./' + c[0] + '/"><div><div class="card-top"><span class="card-icon" aria-hidden="true">' + c[2] + '</span><span class="card-number">' + c[5] + '</span></div><h3>' + c[3] + '</h3><p>' + c[4] + '</p></div><div class="card-arrow"><span>Abrir módulo</span><span>↗</span></div></a>';
  }).join('');
  app.innerHTML = header() + '<main class="page"><section class="home-hero"><div><p class="eyebrow">Laboratório de estudo · versão interativa</p><h1>Aprenda por módulos.<br><em>Explore sem pressa.</em></h1><p class="lede">Uma coleção de laboratórios para estudar Git, GitHub, SSH e Linux. Cada assunto tem sua própria pasta e seus simuladores independentes.</p></div><aside class="hero-visual"><span class="visual-label">Um repositório, vários temas</span><div class="mini-commit"><i class="mini-node"></i><div class="mini-copy"><strong>git/</strong><span>Conflitos · branches · histórico · staging</span></div></div><div class="mini-line"></div><div class="mini-commit"><i class="mini-node incoming"></i><div class="mini-copy"><strong>ssh/ &nbsp; linux/</strong><span>Autenticação · permissões</span></div></div><pre class="hero-code"><span class="current">study-widgets/</span><br>├── git/<br>├── ssh/<br>└── linux/</pre></aside></section><section><div class="section-heading"><h2>Escolha um módulo</h2><p>Três áreas · sete simuladores</p></div><div class="widget-grid">' + cards + '</div></section>' + footer() + '</main>';
}
function category(slug) {
  const meta = categoryInfo[slug];
  const items = modules[slug] || [];
  const cards = items.map(function(w) {
    return '<a class="widget-card" href="./' + w[0] + '/"><div><div class="card-top"><span class="card-icon" aria-hidden="true">' + w[2] + '</span><span class="card-number">' + w[1] + ' / ' + String(items.length).padStart(2,'0') + '</span></div><h3>' + w[3] + '</h3><p>' + w[4] + '</p></div><div class="card-arrow"><span>Abrir simulador</span><span>↗</span></div></a>';
  }).join('');
  app.innerHTML = header() + '<main class="page tool-page"><a class="back-link" href="' + homeHref + '">← Voltar aos módulos</a><section class="tool-heading"><p class="eyebrow">' + meta[0] + '</p><h1>' + meta[1] + '</h1><p class="lede">' + meta[2] + '</p></section><section><div class="section-heading"><h2>Laboratórios deste módulo</h2><p>' + items.length + (items.length === 1 ? ' simulador' : ' simuladores') + '</p></div><div class="widget-grid">' + cards + '</div></section>' + footer() + '</main>';
}
function shell(id, body) {
  const [eyebrow,title,intro,note,noteBody] = info[id];
  app.innerHTML = header() + '<main class="page tool-page"><a class="back-link" href="' + backHref + '">← Voltar ao módulo</a><section class="tool-heading"><p class="eyebrow">' + eyebrow + '</p><h1>' + title + '</h1><p class="lede">' + intro + '</p></section><div class="tool-layout"><section class="panel"><div class="panel-pad">' + body + '</div></section><aside class="note-panel"><h3>' + note + '</h3>' + noteBody + '</aside></div>' + footer() + '</main>';
}
function initTool() {
  if (page === 'git-conflicts') {
    shell(page, `<div class="panel-title"><div><h2>Arquivo em conflito</h2><p>Os dois lados alteraram a mesma linha.</p></div><span class="tag">App.java</span></div><div class="segmented"><button data-action="mode" data-mode="merge" aria-pressed="true">Merge</button><button data-action="mode" data-mode="rebase" aria-pressed="false">Rebase</button></div><div class="code-window" style="margin-top:13px"><div class="code-bar"><span>App.java</span><span id="mode-note">Merge · HEAD = ramo atual</span></div><div class="code-body"><span class="mark-current">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</span><br>String mensagem = "Versão atual";<br><span class="mark-separator">=======</span><br>String mensagem = "Nova funcionalidade";<br><span class="mark-incoming">&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/login</span></div></div><div class="action-row"><button class="choice-button" data-action="resolve" data-choice="current">Aceitar Current</button><button class="choice-button" data-action="resolve" data-choice="incoming">Aceitar Incoming</button><button class="choice-button" data-action="resolve" data-choice="both">Manter os dois</button><button class="choice-button" data-action="resolve" data-choice="manual">Editar manualmente</button></div><div id="manual-box" class="manual-editor"><label class="sr-only" for="manual-text">Sua versão resolvida</label><textarea id="manual-text">String mensagem = "Versão escolhida";</textarea><button class="action-button secondary" data-action="apply-manual" style="margin-top:8px">Aplicar resolução</button></div><div class="result-box" aria-live="polite"><strong>Resultado da resolução</strong><pre id="resolve-result" class="placeholder">Selecione uma opção acima para ver o resultado.</pre></div>`);
    model = {mode:'merge'};
  } else if (page === 'git-branches') {
    shell(page, `<div class="panel-title"><div><h2>Histórico local</h2><p>Ramos e commits deste exemplo.</p></div><span class="tag" id="head-branch">HEAD → main</span></div><div id="branch-graph" class="commit-graph"></div><div class="branch-controls"><label class="sr-only" for="branch-name">Nome da nova branch</label><input id="branch-name" value="feature/login" placeholder="Nome da branch"><button class="action-button" data-action="new-branch">Criar branch</button></div><div class="action-row"><button class="action-button secondary" data-action="checkout">Alternar branch</button><button class="action-button secondary" data-action="new-commit">Criar commit</button></div><div class="branch-state" id="branch-message" aria-live="polite">Em main · HEAD aponta para o commit mais recente.</div>`);
    model = {current:'main', branches:{main:['a1b2c3 · projeto iniciado','d4e5f6 · tela inicial'],'feature/login':['a1b2c3 · projeto iniciado','91ab20 · formulário']},serial:1}; renderBranches();
  } else if (page === 'git-branch-creation') {
    shell(page, `<div class="panel-title"><div><h2>Histórico desenhado</h2><p>Crie ramos e observe os ponteiros e commits.</p></div><span class="tag" id="creation-head">HEAD → main</span></div><div id="branch-creation-graph" class="graph-scroll" role="region" aria-label="Grafo visual de commits; use a rolagem horizontal para explorar"></div><div id="creation-summary" class="diagram-summary" aria-live="polite"></div><div class="branch-sim-controls"><section class="branch-sim-card"><strong>1 · Criar branch</strong><div class="branch-sim-inputs"><label class="sr-only" for="graph-new-name">Nome da branch</label><input id="graph-new-name" type="text" value="feature/checkout" aria-label="Nome da nova branch"><label class="sr-only" for="graph-base">Criar a partir de</label><select id="graph-base" aria-label="Criar a partir da branch"></select><button class="action-button" data-action="create-graph-branch">Criar branch</button></div></section><section class="branch-sim-card"><strong>2 · Trocar de branch</strong><div class="branch-sim-inputs"><label class="sr-only" for="graph-switch">Branch ativa</label><select id="graph-switch" aria-label="Escolha a branch para ativar"></select><button class="action-button secondary" data-action="switch-graph-branch">Trocar para ela</button></div></section><section class="branch-sim-card"><strong>3 · Fazer commit</strong><div class="branch-sim-inputs"><label class="sr-only" for="graph-commit-message">Mensagem do commit</label><input id="graph-commit-message" type="text" value="nova alteração" aria-label="Mensagem do commit"><button class="action-button" data-action="commit-graph">Registrar commit</button></div></section><section class="branch-sim-card"><strong>4 · Fazer merge</strong><div class="branch-sim-inputs"><label class="sr-only" for="graph-merge">Branch para integrar</label><select id="graph-merge" aria-label="Branch que será integrada"></select><button class="action-button secondary" data-action="merge-graph-branch">Integrar na branch ativa</button></div></section></div><div id="graph-status" class="branch-state" aria-live="polite"></div><div class="action-row"><button class="action-button secondary" data-action="reset-graph">Recomeçar o exemplo</button></div>`);
    model = initialVisualBranchModel();
    renderVisualBranches();
  } else if (page === 'git-rebase') {
    shell(page, `<div class="panel-title"><div><h2>Escolha como integrar</h2><p>O ponto de partida é o mesmo.</p></div><span class="tag">main + feature</span></div><div class="strategy-grid"><button class="strategy-card" data-action="strategy" data-strategy="merge" aria-pressed="true"><strong>Merge</strong><span>Une históricos</span></button><button class="strategy-card" data-action="strategy" data-strategy="rebase" aria-pressed="false"><strong>Rebase</strong><span>Reaplica commits</span></button><button class="strategy-card" data-action="strategy" data-strategy="cherry" aria-pressed="false"><strong>Cherry-pick</strong><span>Escolhe um commit</span></button></div><div id="strategy-visual" class="strategy-visual"></div><div class="result-box"><strong id="strategy-title">O que muda</strong><p id="strategy-desc" style="margin:0"></p></div><div class="command-line"><code id="strategy-command"></code></div>`);
    model = {strategy:'merge'}; renderStrategy();
  } else if (page === 'git-staging') {
    shell(page, `<div class="panel-title"><div><h2>Selecione as alterações</h2><p>Marque o que deve entrar neste commit.</p></div><span class="tag">working tree</span></div><div id="working-files" class="file-list"></div><div class="action-row"><button class="action-button" data-action="stage">Preparar selecionados</button><button class="action-button secondary" data-action="unstage">Tirar do staging</button></div><div class="flow-columns" id="flow-columns"></div><div class="branch-controls"><label class="sr-only" for="commit-message">Mensagem do commit</label><input id="commit-message" value="Atualiza a tela de login" placeholder="Mensagem do commit"><button class="action-button" data-action="commit">Commit</button></div><div class="action-row"><button class="action-button secondary" data-action="push">Push para origin</button><button class="action-button secondary" data-action="pull">Pull de origin</button></div><div id="stage-message" class="result-box" aria-live="polite"><strong>Estado do repositório</strong><p style="margin:0">Marque arquivos para movê-los para o staging.</p></div>`);
    model = {working:['src/App.java','src/Login.java','README.md'],staged:[],local:['c17a21 · estrutura inicial'],remote:['c17a21 · estrutura inicial']}; renderStaging();
  } else if (page === 'ssh-authentication') {
    shell(page, `<div class="panel-title"><div><h2>Da sua máquina até o GitHub</h2><p>Escolha uma etapa para entender o que acontece.</p></div><span class="tag">Ed25519</span></div><div class="ssh-diagram"><div class="ssh-card"><strong>Seu computador</strong><code>chave privada 🔒</code></div><div class="ssh-arrow">⇄</div><div class="ssh-card"><strong>Sua conta</strong><code>chave pública</code></div></div><div class="steps"><button class="step-button" data-action="ssh-step" data-step="generate" aria-pressed="true"><span class="step-dot">1</span><span><strong>Gerar um par de chaves</strong><small>A privada fica no computador.</small></span></button><button class="step-button" data-action="ssh-step" data-step="register" aria-pressed="false"><span class="step-dot">2</span><span><strong>Adicionar a pública ao GitHub</strong><small>Compartilhe apenas o arquivo .pub.</small></span></button><button class="step-button" data-action="ssh-step" data-step="connect" aria-pressed="false"><span class="step-dot">3</span><span><strong>Testar a conexão</strong><small>O servidor verifica a assinatura.</small></span></button></div><div class="code-window" style="margin-top:13px"><div class="code-bar"><span>terminal</span><span id="ssh-label">Etapa 1 de 3</span></div><div id="ssh-command" class="code-body"></div></div><div class="result-box"><strong>O que acontece</strong><p id="ssh-explanation" style="margin:0"></p></div>`);
    model = {ssh:'generate'}; renderSSH();
  } else if (page === 'linux-permissions') {
    const rows = [['Proprietário','owner'],['Grupo','group'],['Outros','other']].map(([name,id]) => `<div class="row-name">${name}</div>${[['Ler','r'],['Escrever','w'],['Executar','x']].map(([label,key]) => `<label class="perm-cell"><input type="checkbox" data-perm="${id}-${key}" aria-label="${name}: ${label}"><span>${key}</span></label>`).join('')}`).join('');
    shell(page, `<div class="panel-title"><div><h2>Quem pode fazer o quê?</h2><p>Alterne as permissões e observe os formatos.</p></div><label class="directory-toggle"><input type="checkbox" data-action="directory"> Diretório</label></div><div class="permission-table"><div></div><div class="head">Ler<br>4</div><div class="head">Escrever<br>2</div><div class="head">Executar<br>1</div>${rows}</div><div class="permission-output"><div class="permission-value"><small>Octal</small><strong id="perm-octal">755</strong></div><div class="permission-value"><small>Simbólico</small><strong id="perm-symbolic">rwxr-xr-x</strong></div><div class="permission-value"><small>Tipo</small><strong id="perm-type">arquivo</strong></div></div><div class="command-line"><code id="chmod-command">chmod 755 arquivo.txt</code></div><div class="result-box"><strong>Leitura rápida</strong><p id="perm-explanation" style="margin:0"></p></div>`);
    model = {};
    ['owner-r','owner-w','owner-x','group-r','group-x','other-r','other-x'].forEach(k => { const input=app.querySelector(`[data-perm="${k}"]`); input.checked=true; }); updatePermissions();
  }
}
function initialVisualBranchModel() {
  const commits = [
    {id:'c0',parents:[],branch:'main',message:'projeto criado'},
    {id:'c1',parents:['c0'],branch:'main',message:'estrutura inicial'},
    {id:'c2',parents:['c1'],branch:'main',message:'API pronta'},
    {id:'c3',parents:['c1'],branch:'develop',message:'ambiente de teste'},
    {id:'c4',parents:['c3'],branch:'develop',message:'validações'},
    {id:'c5',parents:['c3'],branch:'feature/login',message:'formulário'},
    {id:'c6',parents:['c5'],branch:'feature/login',message:'autenticação'},
    {id:'c7',parents:['c2'],branch:'hotfix/urgente',message:'corrige erro crítico'},
    {id:'c8',parents:['c2','c7'],branch:'main',message:'merge hotfix'},
    {id:'c9',parents:['c8','c4'],branch:'main',message:'merge develop'}
  ];
  return {
    commits:commits,
    visualBranches:{
      main:{head:'c9',color:'#16a34a',lane:0},
      develop:{head:'c4',color:'#2563eb',lane:1},
      'feature/login':{head:'c6',color:'#9333ea',lane:2},
      'hotfix/urgente':{head:'c7',color:'#dc2626',lane:3}
    },
    current:'main',
    visualSerial:10,
    notice:'Explore as linhas coloridas. Cada etiqueta no fim de uma faixa mostra onde a branch aponta.'
  };
}
const visualBranchColors=['#16a34a','#2563eb','#9333ea','#dc2626','#0891b2','#ca8a04','#db2777','#7c3aed'];
function renderVisualBranches() {
  const entries=Object.entries(model.visualBranches).sort((a,b)=>a[1].lane-b[1].lane);
  const commits=model.commits;
  const indexById={};
  commits.forEach((commit,index)=>{indexById[commit.id]=index;});
  const longestName=Math.max.apply(null,entries.map(entry=>entry[0].length));
  const left=Math.max(132,longestName*7+27);
  const gap=86;
  const xFor=index=>left+index*gap;
  const yFor=lane=>37+lane*66;
  const lastX=xFor(commits.length-1);
  const rightPadding=Math.max.apply(null,entries.map(entry=>entry[0].length*7+38));
  const width=lastX+rightPadding+22;
  const maxLane=Math.max.apply(null,entries.map(entry=>entry[1].lane));
  const height=yFor(maxLane)+42;
  let svg='<svg class="branch-svg" role="img" aria-labelledby="branch-graph-title branch-graph-desc" viewBox="0 0 '+width+' '+height+'" width="'+width+'" height="'+height+'">';
  svg+='<title id="branch-graph-title">Histórico visual de branches</title><desc id="branch-graph-desc">Círculos representam commits. Linhas coloridas mostram a branch em que cada commit foi criado. Merge conecta dois pais.</desc>';
  entries.forEach(entry=>{
    const name=entry[0], branch=entry[1], y=yFor(branch.lane);
    svg+='<line class="graph-lane" x1="'+(left-15)+'" y1="'+y+'" x2="'+(width-12)+'" y2="'+y+'"/>';
    svg+='<text class="graph-lane-label" x="10" y="'+(y+4)+'" fill="'+branch.color+'">'+esc(name)+'</text>';
  });
  commits.forEach(commit=>{
    const childX=xFor(indexById[commit.id]);
    const childY=yFor(model.visualBranches[commit.branch].lane);
    commit.parents.forEach(parentId=>{
      const parent=commits[indexById[parentId]];
      if(!parent)return;
      const parentX=xFor(indexById[parentId]);
      const parentY=yFor(model.visualBranches[parent.branch].lane);
      const midX=(parentX+childX)/2;
      const color=model.visualBranches[commit.branch].color;
      svg+='<path class="graph-edge" d="M '+parentX+' '+parentY+' C '+midX+' '+parentY+', '+midX+' '+childY+', '+childX+' '+childY+'" stroke="'+color+'"/>';
    });
  });
  commits.forEach((commit,index)=>{
    const x=xFor(index), y=yFor(model.visualBranches[commit.branch].lane);
    const shortMessage=commit.message.length>11?commit.message.slice(0,10)+'…':commit.message;
    svg+='<g class="graph-node"><title>'+esc(commit.id+': '+commit.message)+'</title>';
    svg+='<circle cx="'+x+'" cy="'+y+'" r="10" fill="var(--surface)" stroke="'+model.visualBranches[commit.branch].color+'" stroke-width="3"/>';
    svg+='<text class="graph-commit-id" x="'+x+'" y="'+(y+3)+'" text-anchor="middle">'+esc(commit.id.slice(1))+'</text>';
    svg+='<text class="graph-commit-message" x="'+x+'" y="'+(y+22)+'" text-anchor="middle">'+esc(shortMessage)+'</text></g>';
  });
  entries.forEach(entry=>{
    const name=entry[0], branch=entry[1], commitIndex=indexById[branch.head];
    if(commitIndex===undefined)return;
    const headCommit=commits[commitIndex];
    const nodeX=xFor(commitIndex), nodeY=yFor(model.visualBranches[headCommit.branch].lane);
    const pointerY=yFor(branch.lane);
    if(nodeY!==pointerY)svg+='<path class="graph-pointer" d="M '+nodeX+' '+nodeY+' Q '+(nodeX+18)+' '+((nodeY+pointerY)/2)+' '+nodeX+' '+pointerY+'" stroke="'+branch.color+'"/>';
    const label=(name===model.current?'HEAD · ':'')+name;
    const tagWidth=Math.max(56,label.length*6.5+17);
    svg+='<rect class="graph-ref" x="'+(nodeX+14)+'" y="'+(pointerY-11)+'" width="'+tagWidth+'" height="21" rx="8" fill="'+branch.color+'" stroke="'+branch.color+'"/>';
    svg+='<text class="graph-ref-label" x="'+(nodeX+22)+'" y="'+(pointerY+3)+'">'+esc(label)+'</text>';
  });
  svg+='</svg>';
  app.querySelector('#branch-creation-graph').innerHTML=svg;
  app.querySelector('#creation-head').textContent='HEAD → '+model.current;
  app.querySelector('#creation-summary').textContent=commits.length+' commits · '+entries.length+' branches · HEAD aponta para '+model.current+'.';
  app.querySelector('#graph-status').textContent=model.notice;
  const base=app.querySelector('#graph-base'), target=app.querySelector('#graph-switch'), merge=app.querySelector('#graph-merge');
  const oldBase=base.value, oldTarget=target.value, oldMerge=merge.value;
  base.innerHTML=entries.map(entry=>'<option value="'+esc(entry[0])+'">'+esc(entry[0])+'</option>').join('');
  base.value=model.visualBranches[oldBase]?oldBase:model.current;
  target.innerHTML=entries.map(entry=>'<option value="'+esc(entry[0])+'">'+esc(entry[0])+'</option>').join('');
  target.value=model.visualBranches[oldTarget]?oldTarget:model.current;
  const mergeEntries=entries.filter(entry=>entry[0]!==model.current);
  merge.innerHTML=mergeEntries.length?mergeEntries.map(entry=>'<option value="'+esc(entry[0])+'">'+esc(entry[0])+'</option>').join(''):'<option value="">Sem outra branch</option>';
  merge.value=model.visualBranches[oldMerge]&&oldMerge!==model.current?oldMerge:(mergeEntries[0]?.[0]||'');
  app.querySelector('[data-action="merge-graph-branch"]').disabled=mergeEntries.length===0;
}
function renderBranches() {
  app.querySelector('#branch-graph').innerHTML = Object.entries(model.branches).map(([name,commits]) => `<div class="branch-lane ${name===model.current?'is-current':''}"><div class="branch-name">${name===model.current?'● ':''}${esc(name)}</div>${commits.map(c=>`<div class="commit-chip">${esc(c)}</div>`).join('')}</div>`).join('');
  app.querySelector('#head-branch').textContent = `HEAD → ${model.current}`;
}
const strategies = {
  merge:['Os dois caminhos continuam no histórico.','O merge cria um commit que tem os dois lados como ancestrais. Os commits existentes mantêm seus identificadores.','git switch main && git merge feature/login'],
  rebase:['Os commits da feature ganham novos identificadores.','O rebase move a base para o topo de main e reaplica commits, um a um. O histórico fica linear.','git switch feature/login && git rebase main'],
  cherry:['Só o commit escolhido é copiado.','Cherry-pick cria um novo commit em main com a mudança selecionada. O commit original continua na feature.','git switch main && git cherry-pick 91ab20'],
};
function renderStrategy() {
  const s=model.strategy, merge=s==='merge', rebase=s==='rebase', cherry=s==='cherry';
  const main=merge?'<div class="strategy-commit">A1 · base</div><div class="strategy-commit">M2 · main</div><div class="strategy-commit merge-commit">M3 · merge</div>':'<div class="strategy-commit">A1 · base</div><div class="strategy-commit">M2 · main</div>';
  const feature=rebase?'<div class="strategy-commit">A1 · base</div><div class="strategy-commit replayed">M2 · nova base</div><div class="strategy-commit replayed">F1’ · reaplicado</div>':'<div class="strategy-commit">A1 · base</div><div class="strategy-commit">F1 · correção</div><div class="strategy-commit">F2 · login</div>';
  app.querySelector('#strategy-visual').innerHTML=`<div class="strategy-lane"><span>main</span>${main}${cherry?'<div class="strategy-commit replayed">F2’ · cópia</div>':''}</div><div class="strategy-lane"><span>feature/login</span>${feature}</div>`;
  app.querySelectorAll('[data-action="strategy"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.strategy===s)));
  app.querySelector('#strategy-title').textContent=strategies[s][0]; app.querySelector('#strategy-desc').textContent=strategies[s][1]; app.querySelector('#strategy-command').textContent=strategies[s][2];
}
function renderStaging() {
  app.querySelector('#working-files').innerHTML=model.working.length?model.working.map(f=>`<label class="file-row"><input type="checkbox" data-file="${esc(f)}"><code>${esc(f)}</code><small>modificado</small></label>`).join(''):'<div class="result-box">Working tree limpa.</div>';
  const list=a=>a.length?a.map(x=>`<div class="flow-item">${esc(x)}</div>`).join(''):'<span class="tag">vazio</span>';
  app.querySelector('#flow-columns').innerHTML=`<div class="flow-column"><strong>Working tree</strong>${list(model.working)}</div><div class="flow-column"><strong>Staging area</strong>${list(model.staged)}</div><div class="flow-column"><strong>Commits locais</strong>${list(model.local.slice(-2))}</div><div class="flow-column"><strong>Origin</strong>${list(model.remote.slice(-2))}</div>`;
}
const ssh = {
  generate:['Etapa 1 de 3','ssh-keygen -t ed25519 -C "seu-email@example.com"\n# privada: ~/.ssh/id_ed25519\n# pública:  ~/.ssh/id_ed25519.pub','Seu computador cria um par matematicamente relacionado. Defina uma frase secreta para proteger a chave privada.'],
  register:['Etapa 2 de 3','cat ~/.ssh/id_ed25519.pub\n# copie a linha ssh-ed25519\n# GitHub → Settings → SSH and GPG keys','Você cadastra a chave pública na conta. A chave privada continua com você.'],
  connect:['Etapa 3 de 3','ssh -T git@github.com\n# Hi gabrielmazz! You have authenticated.','O GitHub envia um desafio. Seu computador assina com a chave privada; o servidor verifica a assinatura usando a chave pública.'],
};
function renderSSH() { const s=ssh[model.ssh]; app.querySelectorAll('[data-action="ssh-step"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.step===model.ssh))); app.querySelector('#ssh-label').textContent=s[0]; app.querySelector('#ssh-command').textContent=s[1]; app.querySelector('#ssh-explanation').textContent=s[2]; }
function updatePermissions() {
  const roles=['owner','group','other'], perms=[['r',4],['w',2],['x',1]];
  const octal=roles.map(role=>perms.reduce((sum,[key,n])=>sum+(app.querySelector(`[data-perm="${role}-${key}"]`).checked?n:0),0));
  const symbolic=roles.map(role=>perms.map(([key])=>app.querySelector(`[data-perm="${role}-${key}"]`).checked?key:'-').join('')).join('');
  const dir=app.querySelector('[data-action="directory"]').checked;
  app.querySelector('#perm-octal').textContent=octal.join(''); app.querySelector('#perm-symbolic').textContent=symbolic; app.querySelector('#perm-type').textContent=dir?'diretório':'arquivo';
  app.querySelector('#chmod-command').textContent=`chmod ${octal.join('')} ${dir?'meu-diretorio/':'arquivo.txt'}`;
  app.querySelector('#perm-explanation').textContent=roles.map((role,i)=>`${['Proprietário','Grupo','Outros'][i]}: ${perms.filter(([key])=>app.querySelector(`[data-perm="${role}-${key}"]`).checked).map(([key])=>({r:'ler',w:'escrever',x:dir?'acessar':'executar'}[key])).join(', ')||'nenhuma permissão'}`).join('. ')+'.';
}
if(page==='home') home(); else if(page.endsWith('-hub')) category(page.replace('-hub','')); else initTool();
if(localStorage.getItem('study-widgets-theme')==='dark') document.body.dataset.theme='dark';
document.addEventListener('click',event=>{
  const b=event.target.closest('[data-action]'); if(!b||!app.contains(b)) return;
  const a=b.dataset.action;
  if(a==='theme'){const dark=document.body.dataset.theme!=='dark'; if(dark) document.body.dataset.theme='dark'; else delete document.body.dataset.theme; localStorage.setItem('study-widgets-theme',dark?'dark':'light');}
  if(a==='mode'){model.mode=b.dataset.mode; app.querySelectorAll('[data-action="mode"]').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); app.querySelector('#mode-note').textContent=model.mode==='merge'?'Merge · HEAD = ramo atual':'Rebase · HEAD = base atualizada';}
  if(a==='resolve'){model.choice=b.dataset.choice; app.querySelectorAll('[data-action="resolve"]').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); app.querySelector('#manual-box').classList.toggle('is-visible',model.choice==='manual'); if(model.choice!=='manual'){const result=model.choice==='both'?'String mensagem = "Versão atual";\nString mensagem = "Nova funcionalidade";':model.choice==='current'?'String mensagem = "Versão atual";':'String mensagem = "Nova funcionalidade";'; const out=app.querySelector('#resolve-result'); out.classList.remove('placeholder'); out.textContent=result;}}
  if(a==='apply-manual'){const out=app.querySelector('#resolve-result');out.classList.remove('placeholder');out.textContent=app.querySelector('#manual-text').value;}
  if(a==='new-branch'){const name=app.querySelector('#branch-name').value.trim(),msg=app.querySelector('#branch-message'); if(!name)msg.textContent='Digite um nome para criar a branch.';else if(model.branches[name])msg.textContent=`A branch ${name} já existe.`;else{model.branches[name]=[...model.branches[model.current]];model.current=name;msg.textContent=`${name} criada a partir do ponto atual e ativada.`;renderBranches();}}
  if(a==='checkout'){const names=Object.keys(model.branches);model.current=names[(names.indexOf(model.current)+1)%names.length];app.querySelector('#branch-message').textContent=`Em ${model.current} · HEAD aponta para o commit mais recente.`;renderBranches();}
  if(a==='new-commit'){model.serial++;model.branches[model.current].push(`${Math.random().toString(16).slice(2,8)} · nova alteração ${model.serial}`);app.querySelector('#branch-message').textContent=`Commit registrado em ${model.current}; só esse ponteiro avançou.`;renderBranches();}
  if(a==='create-graph-branch'){
    const name=app.querySelector('#graph-new-name').value.trim();
    const base=app.querySelector('#graph-base').value;
    const validName=/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(name)&&!name.includes('..')&&!name.includes('//')&&!name.startsWith('/')&&!name.endsWith('/')&&!name.endsWith('.lock')&&!name.includes('@{');
    if(!validName)model.notice='Use um nome simples, como feature/pesquisa, sem espaços ou barras duplicadas.';
    else if(Object.prototype.hasOwnProperty.call(model.visualBranches,name))model.notice='Essa branch já existe. Escolha outro nome.';
    else{
      const lane=Math.max.apply(null,Object.values(model.visualBranches).map(branch=>branch.lane))+1;
      const color=visualBranchColors[lane%visualBranchColors.length];
      model.visualBranches[name]={head:model.visualBranches[base].head,color:color,lane:lane};
      model.notice='Branch '+name+' criada a partir de '+base+'. HEAD continua em '+model.current+'; criar a branch não troca a ativa.';
    }
    renderVisualBranches();
  }
  if(a==='switch-graph-branch'){
    const target=app.querySelector('#graph-switch').value;
    model.current=target;
    model.notice='Agora HEAD aponta para '+target+'. Os commits novos avançarão esse ponteiro.';
    renderVisualBranches();
  }
  if(a==='commit-graph'){
    const message=app.querySelector('#graph-commit-message').value.trim();
    if(!message)model.notice='Escreva uma mensagem curta para o commit.';
    else{
      const id='c'+model.visualSerial++;
      const parent=model.visualBranches[model.current].head;
      model.commits.push({id:id,parents:[parent],branch:model.current,message:message.slice(0,60)});
      model.visualBranches[model.current].head=id;
      model.notice='Commit '+id+' adicionado em '+model.current+'. Só o ponteiro dessa branch avançou.';
    }
    renderVisualBranches();
  }
  if(a==='merge-graph-branch'){
    const source=app.querySelector('#graph-merge').value;
    if(!source||source===model.current)model.notice='Escolha outra branch para integrar.';
    else{
      const ours=model.visualBranches[model.current].head;
      const theirs=model.visualBranches[source].head;
      if(ours===theirs)model.notice='As duas branches já apontam para o mesmo commit.';
      else{
        const id='c'+model.visualSerial++;
        model.commits.push({id:id,parents:[ours,theirs],branch:model.current,message:'merge '+source});
        model.visualBranches[model.current].head=id;
        model.notice='Merge criado em '+model.current+'. O novo commit tem pais em '+model.current+' e '+source+'.';
      }
    }
    renderVisualBranches();
  }
  if(a==='reset-graph'){model=initialVisualBranchModel();renderVisualBranches();}
  if(a==='strategy'){model.strategy=b.dataset.strategy;renderStrategy();}
  if(a==='stage'){const chosen=[...app.querySelectorAll('[data-file]:checked')].map(x=>x.dataset.file);if(!chosen.length){app.querySelector('#stage-message').innerHTML='<strong>Estado do repositório</strong><p style="margin:0">Marque ao menos um arquivo antes de preparar.</p>';return;}model.staged=[...new Set([...model.staged,...chosen])];model.working=model.working.filter(x=>!chosen.includes(x));renderStaging();app.querySelector('#stage-message').innerHTML='<strong>Estado do repositório</strong><p style="margin:0">Arquivos movidos para o staging.</p>';}
  if(a==='unstage'){model.working=[...model.staged,...model.working];model.staged=[];renderStaging();}
  if(a==='commit'){const message=app.querySelector('#commit-message').value.trim();const box=app.querySelector('#stage-message');if(!model.staged.length)box.innerHTML='<strong>Estado do repositório</strong><p style="margin:0">O staging está vazio. Prepare arquivos primeiro.</p>';else if(!message)box.innerHTML='<strong>Estado do repositório</strong><p style="margin:0">Escreva uma mensagem para este commit.</p>';else{model.local.push(`${Math.random().toString(16).slice(2,8)} · ${message}`);model.staged=[];renderStaging();box.innerHTML='<strong>Estado do repositório</strong><p style="margin:0">Commit local criado. Ele ainda não foi enviado para origin.</p>';}}
  if(a==='push'){const box=app.querySelector('#stage-message');if(model.local.length===model.remote.length)box.innerHTML='<strong>Estado do repositório</strong><p style="margin:0">origin já está sincronizado.</p>';else{model.remote=[...model.local];box.innerHTML='<strong>Estado do repositório</strong><p style="margin:0">Push concluído na simulação: origin recebeu os commits locais.</p>';}}
  if(a==='pull'){const update=`${Math.random().toString(16).slice(2,8)} · atualização remota`;model.remote.push(update);model.local.push(update);renderStaging();app.querySelector('#stage-message').innerHTML='<strong>Estado do repositório</strong><p style="margin:0">Pull simulada: um commit de origin foi integrado localmente.</p>';}
  if(a==='ssh-step'){model.ssh=b.dataset.step;renderSSH();}
});
document.addEventListener('change',event=>{if(event.target.matches('[data-action="directory"],[data-perm]'))updatePermissions();});

