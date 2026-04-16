// ========== DADOS CENTRALIZADOS (para fácil manutenção) ==========
const dadosCurriculo = {
  techTags: ["C", "Java", "Python", "JavaScript", "HTML5", "CSS3", "Linux", "Windows", "IoT (Arduino)", "Git"],
  softSkills: [
    { icon: "fas fa-microphone-alt", text: "Oratória e comunicação" },
    { icon: "fas fa-users", text: "Gestão de pessoas / amizades" },
    { icon: "fas fa-chalkboard-user", text: "Facilidade de aprendizado" },
    { icon: "fas fa-calendar-check", text: "Planejamento e organização" },
    { icon: "fas fa-chart-line", text: "Ótimo em apresentações" }
  ],
  idiomas: [
  { lang: "🇪🇸 Espanhol", level: "Iniciante" },
  { lang: "🇬🇧 Inglês", level: "Iniciante" }
],
  cursosExtras: [
    { icon: "fas fa-wifi", text: "Desvendando o 5G" },
    { icon: "fas fa-lock", text: "Privacidade e Proteção de Dados (LGPD)" },
    { icon: "fas fa-recycle", text: "Economia Circular" }
  ],
  experiencia: [
    {
      titulo: "Técnico de Informática e Suporte",
      periodo: "Atual",
      empresa: "Empresa de Tecnologia · Piracicaba",
      atividades: [
        "Manutenção de computadores, redes e periféricos",
        "Suporte remoto e presencial para usuários",
        "Instalação e configuração de softwares (Windows/Linux)"
      ]
    },
    {
      titulo: "Operador de Loja (Utilidades)",
      periodo: "4 meses",
      empresa: "Loja de Utilidades · Piracicaba",
      atividades: [
        "Atendimento ao cliente e organização de produtos",
        "Controle de estoque e reposição de mercadorias"
      ]
    }
  ],
  formacao: [
    { curso: "Técnico em Desenvolvimento de Sistemas", periodo: "Completo", instituicao: "Senai 'Mário Henrique Simonsen' - Piracicaba (2 anos)" },
    { curso: "Curso de Informática", periodo: "Completo", instituicao: "Microcamp Tecnologia, Piracicaba" },
    { curso: "Ensino Médio", periodo: "2025", instituicao: "Sesi 085, Piracicaba" },
    { curso: "Engenharia de Software", periodo: "Início 2026", instituicao: "Faculdade Uninter" }
  ],
  projetos: [
    { titulo: "🌐 Sites responsivos", descricao: "Criação de sites com HTML, CSS e JavaScript (projetos pessoais)" },
    { titulo: "⚙️ Sistemas em C/C++", descricao: "Programas para controle de estoque e lógica educacional" },
    { titulo: "🐍 Python & Automação", descricao: "Pequenos scripts e projetos escolares com Python" },
    { titulo: "📡 IoT com Arduino", descricao: "Protótipos de automação e sensores (projetos maker)" }
  ],
  badges: [
    "Boa oratória e gestão", "Trabalho em equipe", "Disponibilidade para estágio", '<i class="fab fa-linkedin"></i> <a href="www.linkedin.com/in/pedro-gustavo-hech-339551301" target="_blank" style="color: inherit; text-decoration: none;">LinkedIn: www.linkedin.com/in/pedro-gustavo-hech-339551301',  // LINK DO LINKEDIN, "Aprendiz rápido"
  ]
};

// ========== FUNÇÃO PARA RENDERIZAR TODOS OS DADOS DINÂMICOS ==========
function renderizarCurriculo() {
  // 1. Tech Tags
  const techContainer = document.getElementById("techTagsContainer");
  if (techContainer) {
    techContainer.innerHTML = dadosCurriculo.techTags.map(tag => `<span>${tag}</span>`).join("");
  }

  // 2. Soft Skills
  const softContainer = document.getElementById("softSkillsList");
  if (softContainer) {
    softContainer.innerHTML = dadosCurriculo.softSkills.map(skill => 
      `<li><i class="${skill.icon}"></i> ${skill.text}</li>`
    ).join("");
  }

  // 3. Idiomas (separado visualmente)
const idiomasContainer = document.getElementById("idiomasContainer");
if (idiomasContainer) {
  idiomasContainer.innerHTML = dadosCurriculo.idiomas.map(idioma => `
    <div class="lang-item">
      <span><i class="fas fa-language" style="margin-right: 6px; color: #60d6b4;"></i> ${idioma.lang}</span>
      <span class="lang-level">${idioma.level}</span>
    </div>
  `).join("");
}
  // 4. Cursos Extras
  const cursosContainer = document.getElementById("cursosExtrasList");
  if (cursosContainer) {
    cursosContainer.innerHTML = dadosCurriculo.cursosExtras.map(curso => 
      `<li><i class="${curso.icon}"></i> ${curso.text}</li>`
    ).join("");
  }

  // 5. Experiência profissional
  const expContainer = document.getElementById("experienciaContainer");
  if (expContainer) {
    expContainer.innerHTML = dadosCurriculo.experiencia.map(exp => `
      <div class="job-item">
        <div class="job-title">
          <span>${exp.titulo}</span>
          <span class="date">${exp.periodo}</span>
        </div>
        <div class="company">${exp.empresa}</div>
        <ul class="desc-list">
          ${exp.atividades.map(atv => `<li><i class="fas fa-desktop"></i> ${atv}</li>`).join("")}
        </ul>
      </div>
    `).join("");
  }

  // 6. Formação acadêmica
  const formContainer = document.getElementById("formacaoContainer");
  if (formContainer) {
    formContainer.innerHTML = dadosCurriculo.formacao.map(f => `
      <div class="edu-item">
        <div class="job-title"><span>${f.curso}</span><span class="date">${f.periodo}</span></div>
        <div class="institution">${f.instituicao}</div>
      </div>
    `).join("");
  }

  // 7. Projetos
  const projContainer = document.getElementById("projetosContainer");
  if (projContainer) {
    projContainer.innerHTML = dadosCurriculo.projetos.map(p => `
      <div class="project-item">
        <div class="project-title">${p.titulo}</div>
        <div class="desc-list"><li><i class="fas fa-code"></i> ${p.descricao}</li></div>
      </div>
    `).join("");
  }

  // 8. Badges / Informações adicionais
  const extraContainer = document.getElementById("extraInfoContainer");
  if (extraContainer) {
    extraContainer.innerHTML = dadosCurriculo.badges.map(badge => `<span class="badge"><i class="fas fa-star"></i> ${badge}</span>`).join("");
  }
}

// ========== MODO ESCURO ==========
function initDarkMode() {
  const darkBtn = document.getElementById("darkModeBtn");
  if (!darkBtn) return;
  const prefersDark = localStorage.getItem("darkMode") === "true";
  if (prefersDark) {
    document.body.classList.add("dark");
  }
  darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("darkMode", isDark);
    darkBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i> Modo Claro' : '<i class="fas fa-moon"></i> Modo Escuro';
  });
  // atualizar texto do botão caso já esteja escuro
  if (document.body.classList.contains("dark")) {
    darkBtn.innerHTML = '<i class="fas fa-sun"></i> Modo Claro';
  }
}

// ========== FUNÇÃO PARA IMPRIMIR / SALVAR COMO PDF ==========
function setupPrint() {
  const printBtn = document.getElementById("printPDFbtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }
}

// ========== INICIALIZAÇÃO ==========
document.addEventListener("DOMContentLoaded", () => {
  renderizarCurriculo();
  initDarkMode();
  setupPrint();
});