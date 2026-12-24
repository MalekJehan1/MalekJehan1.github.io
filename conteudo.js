// TODO O TEXTO DO SITE FICA AQUI, em português (pt) e inglês (en).
// Links vazios ("") não aparecem na página.
// "forma" escolhe o desenho das partículas do projeto: "celular", "grade" ou "fluxo".
const CONTATO = {
  email: "malek.r.j@hotmail.com",
  linkedin: "https://linkedin.com/in/malekjehani",
  github: "https://github.com/MalekJehan1",
};

const CONTEUDO = {
  pt: {
    nome: "Malek Jehani",
    iniciais: "MJ", // desenhadas em partículas no fim da página
    cargo: "Desenvolvedor de Software",
    titulo: "Eu construo apps mobile e as APIs por trás deles.",
    resumo: "Desenvolvedor de Software na Veplex, em Passo Fundo, RS. Flutter no celular, Laravel e PostgreSQL no back-end.",
    chamada: "Vamos conversar sobre back-end ou mobile?",

    ofereco: [
      { titulo: "Back-end e APIs.", texto: "APIs REST em PHP (Laravel) e consultas SQL em PostgreSQL." },
      { titulo: "Mobile até a loja.", texto: "Apps em Flutter publicados na Google Play e na App Store." },
      { titulo: "Base em testes.", texto: "Automação com Playwright e testes de carga com K6." },
      { titulo: "Em TI desde 2022.", texto: "Do suporte e da infraestrutura ao desenvolvimento de software." },
    ],

    projetos: [
      {
        nome: "Apps mobile da Veplex", forma: "celular", link: "",
        resumo: "Aplicativos multiplataforma da empresa e as APIs que eles consomem.",
        papel: "Desenvolvedor de Software. Desde agosto de 2025.",
        numero: "2 lojas", numeroTexto: "Google Play e App Store",
        pontos: ["Desenvolvimento dos apps em Flutter e Dart, para Android e iOS.", "APIs em Laravel e consultas em PostgreSQL.", "Notificações push com Firebase Cloud Messaging.", "Integração de plugins e SDKs nativos."],
        tecnologias: ["Flutter", "Dart", "PHP", "Laravel", "PostgreSQL", "Firebase"],
      },
      {
        nome: "ai-autodev", forma: "fluxo", link: "https://github.com/MalekJehan1/ai-autodev",
        resumo: "Um orquestrador de desenvolvimento com IA: recebe um repositório e uma instrução, e entrega o código testado e revisado.",
        papel: "Projeto próprio, código público. 2026.",
        numero: "5 etapas", numeroTexto: "planejar, codificar, testar, revisar e publicar",
        pontos: ["Tarefas fáceis vão para modelos baratos; as difíceis, para os mais fortes.", "Se um provedor falha ou esgota a cota, o trabalho segue no próximo.", "Os agentes só leem e escrevem dentro da pasta de cada trabalho.", "Nada é publicado sem passar pelos testes e pela revisão."],
        tecnologias: ["Python", "FastAPI", "LiteLLM", "Docker", "SQLite"],
      },
      {
        nome: "Zona Off", forma: "grade", link: "https://github.com/MalekJehan1/zona_off",
        resumo: "15 minijogos para celular que funcionam sem internet e sem cadastro, de Sudoku e 2048 a Cobrinha.",
        papel: "Projeto próprio, código público. 2026.",
        numero: "103", numeroTexto: "testes automatizados de regras, geradores e telas",
        pontos: ["Fases de lógica geradas no próprio aparelho e verificadas para sempre terem solução.", "Regra de cada jogo separada da tela, para testar sem interface.", "Partida salva, recordes e desafio do dia.", "Dois visuais completos: claro e neon."],
        tecnologias: ["Flutter", "Dart", "Riverpod", "Flame", "go_router"],
      },
    ],

    // Aparecem em cartões; o primeiro é o maior
    independentes: [
      { tipo: "Web", nome: "LMI Stats", texto: "Estatísticas de League of Legends com a API oficial da Riot: perfil, histórico de partidas e desempenho por campeão. O cliente da API respeita os limites de uso da Riot. Next.js, TypeScript, PostgreSQL e Redis.", links: [["GitHub", "https://github.com/MalekJehan1/lmi-stats"]] },
      { tipo: "Em construção", nome: "LMI Connect", texto: "App de comunicação no estilo do Discord: servidores, chat, voz, câmera e compartilhamento de tela em tempo real. Flutter, Go, PostgreSQL, Redis e LiveKit. Repositório privado.", links: [] },
      { tipo: "Front-end e API", nome: "GymControl", texto: "Gestão de academia com alunos, professores e treinos. Login com JWT e permissões por perfil. Node.js, Express e PostgreSQL.", links: [["Abrir o site", "https://gymcontrol-web.vercel.app"], ["GitHub", "https://github.com/MalekJehan1/gymcontrol-api"]] },
      { tipo: "Extensão do Chrome", nome: "AmoExtension", texto: "Copia os pedidos do painel Amo Delivery já formatados para o WhatsApp. JavaScript.", links: [["GitHub", "https://github.com/MalekJehan1/AmoExtension"]] },
    ],

    experiencia: [
      { periodo: "2025 até hoje", cargo: "Desenvolvedor de Software", empresa: "Veplex", pontos: ["Apps multiplataforma com Flutter e Dart.", "Desenvolvimento e manutenção de APIs em Laravel.", "Apoio a build, versionamento e publicação dos apps nas lojas."] },
      { periodo: "2024 a 2025", cargo: "Trilha AWS & AI for Software QA", empresa: "Compass UOL", pontos: ["Fundamentos e planejamento de testes.", "Automação com Playwright e carga com K6.", "Fundamentos de IA e integração com FlowiseAI."] },
      { periodo: "2022 a 2024", cargo: "Assistente de T.I.", empresa: "Automasul", pontos: ["Suporte aos funcionários, com foco em infraestrutura de TI.", "Scripts para automatizar processos.", "Instalação de aplicativos e acesso a sistemas e VPN."] },
    ],

    // Abrir um grupo acende as skills dele na esfera
    skills: [
      { grupo: "Back-end", texto: "Laravel e PostgreSQL na Veplex; Node.js, Redis e Docker nos projetos próprios.", itens: ["PHP", "Laravel", "Node.js", "APIs REST", "PostgreSQL", "Redis", "Docker"] },
      { grupo: "Mobile", texto: "Um código em Flutter para Android e iOS, com push e integrações nativas.", itens: ["Flutter", "Dart", "Riverpod", "Flame", "Firebase", "Plugins nativos"] },
      { grupo: "Testes e IA", texto: "Testes e FlowiseAI na trilha da Compass UOL; agentes com vários modelos no ai-autodev.", itens: ["Playwright", "K6", "FlowiseAI", "LiteLLM"] },
      { grupo: "Outras linguagens", texto: "Python, TypeScript e JavaScript nos projetos próprios; C#, Java e C++ em cursos.", itens: ["Python", "TypeScript", "JavaScript", "C#", "Java", "C++"] },
    ],

    formacao: [
      { titulo: "Ciência da Computação", detalhe: "IFSUL, Campus Passo Fundo. Conclusão prevista para 2028/1" },
    ],
    cursos: [
      { titulo: "Java e orientação a objetos", detalhe: "Udemy, 54,5h. Spring Boot, JPA, Hibernate, MySQL e MongoDB" },
      { titulo: "C# e orientação a objetos", detalhe: "Udemy, 38h. ASP.NET, Entity Framework e LINQ" },
      { titulo: "Linguagens C e C++", detalhe: "Udemy, 20,5h" },
    ],
    idiomas: [
      { titulo: "Português", detalhe: "nativo" },
      { titulo: "Inglês", detalhe: "intermediário" },
      { titulo: "Árabe", detalhe: "básico" },
    ],

    ui: {
      pular: "Pular para o conteúdo", sobre: "Sobre", projetos: "Projetos", experiencia: "Experiência", contato: "Contato",
      falar: "Fale comigo", ver: "Ver projetos", hOfereco: "O que eu ofereço", hProjetos: "Trabalhos em destaque",
      hSkills: "O que eu uso", dica: "Arraste para girar", hIndependentes: "Projetos independentes", hFormacao: "Formação", hCursos: "Cursos", hIdiomas: "Idiomas",
      enviar: "Enviar e-mail", copiar: "Copiar e-mail", copiado: "E-mail copiado.", erroCopia: "Não foi possível copiar. Selecione o e-mail acima.",
      abrir: "Abrir o terminal", fechar: "Fechar o terminal", ola: "Olá! Digite ajuda para ver os comandos.", dicaCampo: "digite ajuda", naoAchei: "Comando não encontrado. Digite ajuda.",
      comandos: { ajuda: ["ajuda", "lista os comandos"], sobre: ["sobre", "quem eu sou"], projetos: ["projetos", "o que já fiz"], experiencia: ["experiencia", "onde trabalhei"], skills: ["skills", "o que eu uso"], contato: ["contato", "como falar comigo"], limpar: ["limpar", "limpa a tela"], sair: ["sair", "fecha o terminal"] },
    },
  },

  en: {
    nome: "Malek Jehani",
    iniciais: "MJ",
    cargo: "Software Developer",
    titulo: "I build mobile apps and the APIs behind them.",
    resumo: "Software Developer at Veplex, based in Passo Fundo, Brazil. Flutter on the phone, Laravel and PostgreSQL on the back end.",
    chamada: "Want to talk about back end or mobile?",

    ofereco: [
      { titulo: "Back end and APIs.", texto: "REST APIs in PHP (Laravel) and SQL queries in PostgreSQL." },
      { titulo: "Mobile, up to the store.", texto: "Flutter apps published on Google Play and the App Store." },
      { titulo: "Grounded in testing.", texto: "Automation with Playwright and load testing with K6." },
      { titulo: "In IT since 2022.", texto: "From support and infrastructure to software development." },
    ],

    projetos: [
      {
        nome: "Veplex mobile apps", forma: "celular", link: "",
        resumo: "The company's cross-platform apps and the APIs they rely on.",
        papel: "Software Developer. Since August 2025.",
        numero: "2 stores", numeroTexto: "Google Play and App Store",
        pontos: ["App development in Flutter and Dart, for Android and iOS.", "Laravel APIs and PostgreSQL queries.", "Push notifications with Firebase Cloud Messaging.", "Native plugin and SDK integration."],
        tecnologias: ["Flutter", "Dart", "PHP", "Laravel", "PostgreSQL", "Firebase"],
      },
      {
        nome: "ai-autodev", forma: "fluxo", link: "https://github.com/MalekJehan1/ai-autodev",
        resumo: "An AI development orchestrator: it takes a repository and an instruction, and delivers tested, reviewed code.",
        papel: "Personal project, public code. 2026.",
        numero: "5 steps", numeroTexto: "plan, code, test, review and publish",
        pontos: ["Easy tasks go to cheap models; hard ones go to the strongest.", "If a provider fails or runs out of quota, the job moves on to the next.", "Agents can only read and write inside each job's folder.", "Nothing is published without passing tests and review."],
        tecnologias: ["Python", "FastAPI", "LiteLLM", "Docker", "SQLite"],
      },
      {
        nome: "Zona Off", forma: "grade", link: "https://github.com/MalekJehan1/zona_off",
        resumo: "15 mobile minigames that work with no internet and no sign-up, from Sudoku and 2048 to Snake.",
        papel: "Personal project, public code. 2026.",
        numero: "103", numeroTexto: "automated tests for rules, generators and screens",
        pontos: ["Logic levels generated on the device and checked to always have a solution.", "Each game's rules kept apart from its screen, so they can be tested without a UI.", "Saved games, high scores and a daily challenge.", "Two complete looks: light and neon."],
        tecnologias: ["Flutter", "Dart", "Riverpod", "Flame", "go_router"],
      },
    ],

    independentes: [
      { tipo: "Web", nome: "LMI Stats", texto: "League of Legends statistics from Riot's official API: profile, match history and performance by champion. The API client respects Riot's rate limits. Next.js, TypeScript, PostgreSQL and Redis.", links: [["GitHub", "https://github.com/MalekJehan1/lmi-stats"]] },
      { tipo: "In progress", nome: "LMI Connect", texto: "A Discord-style communication app: servers, chat, voice, camera and screen sharing in real time. Flutter, Go, PostgreSQL, Redis and LiveKit. Private repository.", links: [] },
      { tipo: "Front end and API", nome: "GymControl", texto: "Gym management with students, trainers and workouts. JWT login and role-based permissions. Node.js, Express and PostgreSQL.", links: [["Open the site", "https://gymcontrol-web.vercel.app"], ["GitHub", "https://github.com/MalekJehan1/gymcontrol-api"]] },
      { tipo: "Chrome extension", nome: "AmoExtension", texto: "Copies orders from the Amo Delivery panel, already formatted for WhatsApp. JavaScript.", links: [["GitHub", "https://github.com/MalekJehan1/AmoExtension"]] },
    ],

    experiencia: [
      { periodo: "2025 to now", cargo: "Software Developer", empresa: "Veplex", pontos: ["Cross-platform apps with Flutter and Dart.", "Development and maintenance of Laravel APIs.", "Support with builds, versioning and store releases."] },
      { periodo: "2024 to 2025", cargo: "AWS & AI for Software QA program", empresa: "Compass UOL", pontos: ["Testing fundamentals and planning.", "Automation with Playwright and load tests with K6.", "AI fundamentals and FlowiseAI integration."] },
      { periodo: "2022 to 2024", cargo: "IT Assistant", empresa: "Automasul", pontos: ["Employee support, focused on IT infrastructure.", "Scripts to automate processes.", "Application installs, system and VPN access."] },
    ],

    skills: [
      { grupo: "Back end", texto: "Laravel and PostgreSQL at Veplex; Node.js, Redis and Docker in my own projects.", itens: ["PHP", "Laravel", "Node.js", "REST APIs", "PostgreSQL", "Redis", "Docker"] },
      { grupo: "Mobile", texto: "One Flutter codebase for Android and iOS, with push and native integrations.", itens: ["Flutter", "Dart", "Riverpod", "Flame", "Firebase", "Native plugins"] },
      { grupo: "Testing and AI", texto: "Testing and FlowiseAI in the Compass UOL program; multi-model agents in ai-autodev.", itens: ["Playwright", "K6", "FlowiseAI", "LiteLLM"] },
      { grupo: "Other languages", texto: "Python, TypeScript and JavaScript in my own projects; C#, Java and C++ in courses.", itens: ["Python", "TypeScript", "JavaScript", "C#", "Java", "C++"] },
    ],

    formacao: [
      { titulo: "B.Sc. Computer Science", detalhe: "IFSUL, Passo Fundo campus. Expected in the first half of 2028" },
    ],
    cursos: [
      { titulo: "Java and object orientation", detalhe: "Udemy, 54.5h. Spring Boot, JPA, Hibernate, MySQL and MongoDB" },
      { titulo: "C# and object orientation", detalhe: "Udemy, 38h. ASP.NET, Entity Framework and LINQ" },
      { titulo: "C and C++", detalhe: "Udemy, 20.5h" },
    ],
    idiomas: [
      { titulo: "Portuguese", detalhe: "native" },
      { titulo: "English", detalhe: "intermediate" },
      { titulo: "Arabic", detalhe: "basic" },
    ],

    ui: {
      pular: "Skip to content", sobre: "About", projetos: "Work", experiencia: "Experience", contato: "Contact",
      falar: "Get in touch", ver: "See the work", hOfereco: "What I offer", hProjetos: "Featured work",
      hSkills: "What I use", dica: "Drag to spin", hIndependentes: "Independent projects", hFormacao: "Education", hCursos: "Courses", hIdiomas: "Languages",
      enviar: "Send email", copiar: "Copy email", copiado: "Email copied.", erroCopia: "Couldn't copy. Select the email above.",
      abrir: "Open the terminal", fechar: "Close the terminal", ola: "Hi! Type help to see the commands.", dicaCampo: "type help", naoAchei: "Command not found. Type help.",
      comandos: { ajuda: ["help", "list the commands"], sobre: ["about", "who I am"], projetos: ["work", "what I've done"], experiencia: ["experience", "where I've worked"], skills: ["skills", "what I use"], contato: ["contact", "how to reach me"], limpar: ["clear", "clear the screen"], sair: ["exit", "close the terminal"] },
    },
  },
};
