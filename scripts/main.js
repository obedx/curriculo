// =========================
// arquivo tradutor de inglês pra português
// =========================

document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.getElementById('lang-toggle');
  const toggleLabel = toggleButton.querySelector('span');
  const html = document.documentElement;

  const elements = document.querySelectorAll('[data-i18n]');

  // guarda o conteúdo original em inglês
  const originalContent = new Map();
  elements.forEach(el => {
    originalContent.set(el, el.innerHTML);
  });

  let currentLang = localStorage.getItem('lang') || 'en';

  // somente português
  const ptTranslations = {
    nav_about: 'Sobre',
    nav_skills: 'Competências',
    nav_experience: 'Experiência',
    nav_education: 'Formação',
    nav_contact: 'Contato',

    role: 'Líder de Garantia da Qualidade de Software',
    hero_summary:
      'QA Lead com mais de 4 anos de experiência em sistemas ERP, focada em qualidade sustentável por meio de testes manuais aprofundados, automação estratégica e iniciativas de QA apoiadas por IA.',

    about_title: '✦︎ Sobre ✦︎',
    about_p1:
      'QA Lead e Analista de QA Pleno, residente em Curitiba, Brasil, com atuação em sistemas ERP Web e Desktop e foco na evolução contínua dos processos de qualidade.',
    about_p2:
      'Experiência na definição, execução e evolução de estratégias de QA, combinando sólida base em testes manuais com a estruturação e amadurecimento da automação de testes, integração com pipelines CI/CD e uso estratégico de soluções baseadas em IA como apoio ao trabalho do time.',

    // COMPETENCIAS TECNICAS
    skills_title: '✦︎ Competências Técnicas ✦︎',
    skill_automation:
      '<strong>Automação de Testes:</strong> Robot Framework, Python, Playwright (MCP).',
    skill_api:
      '<strong>Testes de API:</strong> Postman.',
    skill_cicd:
      '<strong>CI/CD & Versionamento:</strong> Jenkins, Git, SVN.',
    skill_db:
      '<strong>Banco de Dados:</strong> SQL Server, Firebird.',
    skill_management:
      '<strong>Gestão e Qualidade:</strong> Jira, Movidesk, métricas de QA, Agile (Scrum e Kanban).',
    skill_testing_types:
      '<strong>Tipos de Teste:</strong> Exploratórios, Funcionais, Regressão, Integração, E2E e Usabilidade.',
    skill_ai:
      '<strong>IA aplicada a QA:</strong> Uso e desenvolvimento de ferramentas baseadas em LLMs (Cursor, MCPs) para apoio na criação, refinamento e documentação de cenários de teste, além de suporte à automação.',
    skill_soft:
      '<strong>Soft Skills:</strong> Liderança técnica, mentoria, documentação técnica e funcional, comunicação clara, autonomia técnica e análise de impacto sistêmico.',

    // EXPERIENCIA PROFISSIONAL
    experience_title: '✦︎ Experiência Profissional ✦︎',
    education_title: '✦︎ Formação ✦︎',
    contact_title: '✦︎ Contato ✦︎',

    exp_qalead_date: 'Jun 2025 — Atualmente',
    exp_qalead_role: 'QA Lead',
    exp_qalead_1:
      'Liderança técnica e operacional do time de QA, com definição de estratégias de validação, prioridades, cronogramas e padrões de qualidade para sistemas ERP.',
    exp_qalead_2:
      'Planejamento e acompanhamento das atividades do time, garantindo cobertura adequada de testes, previsibilidade e redução de riscos em releases.',
    exp_qalead_3:
      'Alinhamento contínuo com Product Owners e desenvolvedores para definição de critérios de aceitação, análise de riscos e decisões de qualidade.',
    exp_qalead_4:
      'Criação, manutenção e revisão de testes automatizados com Robot Framework, integrados a pipelines CI/CD.',
    exp_qalead_5:
      'Liderança na adoção de IA aplicada a QA, com colaboração no desenvolvimento de ferramenta interna para criação e documentação de cenários de teste.',

    exp_qaanalyst_date: 'Mar 2022 — Atualmente',
    exp_qaanalyst_role: 'Analista de QA',
    exp_qaanalyst_1:
      'Execução de testes manuais funcionais, exploratórios e de regressão em sistemas ERP Web e Desktop.',
    exp_qaanalyst_2:
      'Automação de testes com Robot Framework e Python.',
    exp_qaanalyst_3:
      'Execução de testes de integração e testes de API (Postman).',
    exp_qaanalyst_4:
      'Análise de impacto sistêmico em módulos ERP.',
    exp_qaanalyst_5:
      'Aplicação de práticas ágeis (Scrum e Kanban).',

    exp_support_date: 'Mar 2021 — Mar 2022',
    exp_support_role: 'Analista de Suporte',
    exp_support_1:
      'Atendimento técnico a clientes em sistemas ERP.',
    exp_support_2:
      'Documentação de processos e interface entre áreas de negócio e desenvolvimento.',
    exp_support_3:
      'Uso de Jira, Movidesk, CRM, Trello e SQL.',

    exp_intern_date: '2019',
    exp_intern_role: 'Estagiária de TI',
    exp_intern_1:
      'Documentação e análise de sistemas.',
    exp_intern_2:
      'Prototipação de interfaces e desenvolvimento front-end.',

    exp_ontime_date: 'Ago 2018 — Mar 2021',
    exp_ontime_role: 'Atendimento ao Cliente · E-commerce · Marketing',
    exp_ontime_1:
      'Marketing digital, e-commerce e gestão comercial.',
    exp_ontime_2:
      'Organização de processos, análise de dados e comunicação com clientes.',

    // FORMACAO
    edu_1:
      '<strong>Pós-graduação — Desenvolvimento de Aplicações de IA Generativa</strong><br/>Anhanguera Educacional (Jan 2026 – Nov 2026)',
    edu_2:
      '<strong>Pós-graduação — Engenharia de Software com Ênfase em Qualidade e Testes</strong><br/>Anhanguera Educacional (Mar 2025 – Jan 2026)',
    edu_3:
      '<strong>Análise e Desenvolvimento de Sistemas</strong><br/>UNINTER (Aug 2018 – Sep 2022)',

    //KEYWORDS
    keywords_title: '✦︎ Palavras-chave ✦︎',
    kw_qalead: 'QA Lead',
    kw_qaanalyst: 'Analista de QA',
    kw_seniorqa: 'QA Sênior',
    kw_sdet: 'Engenheira de Testes de Software',
    kw_automation: 'Automação de Testes',
    kw_robot: 'Robot Framework',
    kw_python: 'Python',
    kw_playwright: 'Playwright',
    kw_api: 'Testes de API',
    kw_ci: 'CI/CD',
    kw_jenkins: 'Jenkins',
    kw_git: 'Git',
    kw_erp: 'Sistemas ERP',
    kw_integration: 'Testes de Integração',
    kw_regression: 'Testes de Regressão',
    kw_exploratory: 'Testes Exploratórios',
    kw_agile: 'Ágil',
    kw_scrum: 'Scrum',
    kw_kanban: 'Kanban',
    kw_ai: 'IA aplicada a QA',
    kw_llm: 'LLMs',

  };

  function applyLanguage() {
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');

      if (currentLang === 'pt' && ptTranslations[key]) {
        el.innerHTML = ptTranslations[key];
      }

      if (currentLang === 'en') {
        el.innerHTML = originalContent.get(el);
      }
    });

    toggleLabel.textContent = currentLang === 'en' ? 'PT' : 'EN';
    html.setAttribute('lang', currentLang === 'en' ? 'en' : 'pt-BR');
    localStorage.setItem('lang', currentLang);
  }

  toggleButton.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'pt' : 'en';
    applyLanguage();
  });

  applyLanguage();
});
