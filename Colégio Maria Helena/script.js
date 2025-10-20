// Script para o formulário de contato, mapa e interações
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contactForm');
  const statusMessage = document.getElementById('statusMessage');
  const backToTop = document.getElementById('backToTop');
  const loadingScreen = document.getElementById('loadingScreen');
  const courseModal = document.getElementById('courseModal');

  // Esconder loading screen após carregamento - CORREÇÃO
  setTimeout(() => {
    loadingScreen.style.opacity = '0';
    setTimeout(() => {
      loadingScreen.style.display = 'none';
    }, 500);
  }, 1500);

  // Botão Voltar ao Topo
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Observador para animações - CORREÇÃO (sem loop)
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        // Para de observar após a animação
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Aplicar animação às seções
  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });

  // Modal para cursos
  document.querySelectorAll('.course-btn').forEach(button => {
    button.addEventListener('click', function() {
      const course = this.getAttribute('data-course');
      const modalTitle = document.getElementById('modalTitle');
      const modalContent = document.getElementById('modalContent');
      
      let title = '';
      let content = '';
      
      switch(course) {
        case 'fundamental':
          title = 'Ensino Fundamental II';
          content = `
            <p><strong>Período:</strong> 6º ao 9º ano</p>
            <p><strong>Horário:</strong> 7h30 às 12h</p>
            <p><strong>Disciplinas:</strong> Português, Matemática, Ciências, História, Geografia, Inglês, Educação Física, Artes</p>
            <p><strong>Atividades Extras:</strong> Robótica, Teatro, Coral, Esportes</p>
            <p>Formação completa com base sólida para o Ensino Médio.</p>
          `;
          break;
        case 'medio':
          title = 'Ensino Médio';
          content = `
            <p><strong>Duração:</strong> 3 anos</p>
            <p><strong>Horário:</strong> 7h30 às 13h</p>
            <p><strong>Preparação:</strong> ENEM e Vestibulares</p>
            <p><strong>Diferenciais:</strong> Simulados regulares, Orientação Profissional, Plantão de Dúvidas</p>
            <p><strong>Projetos:</strong> Feira de Profissões, Simulação da ONU</p>
          `;
          break;
        case 'tecnico':
          title = 'Ensino Médio Técnico';
          content = `
            <p><strong>Duração:</strong> 4 anos</p>
            <p><strong>Horário:</strong> 7h30 às 17h (integral)</p>
            <p><strong>Cursos Técnicos:</strong></p>
            <ul>
              <li>Administração</li>
              <li>Informática</li>
              <li>Meio Ambiente</li>
            </ul>
            <p><strong>Vantagens:</strong> Formação profissional integrada ao ensino médio, Estágio supervisionado</p>
          `;
          break;
        case 'eja':
          title = 'EJA - Educação de Jovens e Adultos';
          content = `
            <p><strong>Público:</strong> Jovens a partir de 15 anos e adultos</p>
            <p><strong>Horário:</strong> Noturno - 19h às 22h</p>
            <p><strong>Modalidades:</strong></p>
            <ul>
              <li>Ensino Fundamental (1º ao 9º ano)</li>
              <li>Ensino Médio</li>
            </ul>
            <p><strong>Vantagens:</strong></p>
            <ul>
              <li>Aceleração de estudos</li>
              <li>Horário compatível com trabalho</li>
              <li>Material didático gratuito</li>
              <li>Certificado reconhecido nacionalmente</li>
            </ul>
            <p><strong>Documentos para Matrícula:</strong> RG, CPF, Histórico Escolar (se houver)</p>
          `;
          break;
      }
      
      modalTitle.textContent = title;
      modalContent.innerHTML = content;
      courseModal.style.display = 'block';
    });
  });

  // Modal para jornal
  document.querySelectorAll('.journal-btn').forEach(button => {
    button.addEventListener('click', function() {
      const issueTitle = this.closest('.journal-issue').querySelector('.issue-cover h3').textContent;
      const issueDate = this.closest('.journal-issue').querySelector('.issue-date').textContent;
      const journalModal = document.getElementById('journalModal');
      const journalModalTitle = document.getElementById('journalModalTitle');
      const journalModalContent = document.getElementById('journalModalContent');
      
      let content = '';
      
      switch(issueTitle) {
        case 'Edição Especial - 25 Anos':
          content = `
            <h4>Edição Comemorativa - 25 Anos do Colégio Maria Helena</h4>
            <p><strong>Data de Publicação:</strong> ${issueDate}</p>
            <div class="journal-article">
              <h5>Mensagem da Diretoria</h5>
              <p>É com grande alegria que comemoramos 25 anos de dedicação à educação em Pontal do Paraná.</p>
            </div>
          `;
          break;
        case 'Volta às Aulas':
          content = `
            <h4>Volta às Aulas - ${issueDate}</h4>
            <p><strong>Data de Publicação:</strong> ${issueDate}</p>
            <div class="journal-article">
              <h5>Novidades para o Semestre</h5>
              <p>Este semestre traz novas metodologias de ensino e projetos interdisciplinares.</p>
            </div>
          `;
          break;
        case 'Festa Junina':
          content = `
            <h4>Festa Junina - ${issueDate}</h4>
            <p><strong>Data de Publicação:</strong> ${issueDate}</p>
            <div class="journal-article">
              <h5>Arraial do Maria Helena</h5>
              <p>Nossa festa junina foi um sucesso! Comidas típicas e muita diversão.</p>
            </div>
          `;
          break;
      }
      
      journalModalTitle.textContent = issueTitle;
      journalModalContent.innerHTML = content;
      journalModal.style.display = 'block';
    });
  });

  // Fechar modais
  document.querySelectorAll('.close-modal').forEach(closeBtn => {
    closeBtn.addEventListener('click', function() {
      courseModal.style.display = 'none';
      document.getElementById('journalModal').style.display = 'none';
    });
  });

  // Fechar modal clicando fora
  window.addEventListener('click', function(event) {
    if (event.target === courseModal) {
      courseModal.style.display = 'none';
    }
    if (event.target === document.getElementById('journalModal')) {
      document.getElementById('journalModal').style.display = 'none';
    }
  });

  // Alertas - fechar
  document.querySelectorAll('.alert-close').forEach(button => {
    button.addEventListener('click', function() {
      this.closest('.alert').style.display = 'none';
    });
  });

  // Chatbot simples
  const chatbotToggle = document.getElementById('chatbotToggle');
  const chatbot = document.getElementById('chatbot');
  const closeChatbot = document.getElementById('closeChatbot');
  
  if (chatbotToggle && chatbot) {
    chatbotToggle.addEventListener('click', () => {
      chatbot.classList.toggle('open');
    });
    
    closeChatbot.addEventListener('click', () => {
      chatbot.classList.remove('open');
    });
  }

  // Inicializar mapa
  function initMap() {
    // Coordenadas do Colégio Maria Helena (Pontal do Paraná)
    const collegeCoords = [-25.5800, -48.3561];
    
    // Criar mapa
    const map = L.map('map').setView(collegeCoords, 15);
    
    // Adicionar camada do OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(map);
    
    // Adicionar marcador
    const marker = L.marker(collegeCoords).addTo(map);
    marker.bindPopup(`
      <div style="text-align: center; padding: 8px;">
        <strong>Colégio Maria Helena</strong><br>
        Rua Tamandaré, 405<br>
        Balneário Shangri-Lá<br>
        Pontal do Paraná-PR
      </div>
    `).openPopup();
    
    // Ajustar o mapa quando a janela for redimensionada
    window.addEventListener('resize', function() {
      setTimeout(() => {
        map.invalidateSize();
      }, 100);
    });
  }

  // Formulário de contato
  form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Simulação de envio
    statusMessage.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
    statusMessage.style.color = '#059669';
    statusMessage.style.backgroundColor = '#ECFDF5';
    statusMessage.style.padding = '12px';
    statusMessage.style.borderRadius = '8px';
    statusMessage.style.border = '1px solid #059669';
    
    // Limpar formulário após 2 segundos
    setTimeout(function() {
      form.reset();
    }, 2000);
  });

  // Adicionar smooth scrolling para links de navegação
  document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 100,
          behavior: 'smooth'
        });
      }
    });
  });

  // Inicializar o mapa quando a página carregar
  initMap();

  // Cookie Banner
  function initCookieBanner() {
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptCookies = document.getElementById('acceptCookies');
    const rejectCookies = document.getElementById('rejectCookies');
    const privacyPolicy = document.getElementById('privacyPolicy');

    // Verificar se o usuário já fez uma escolha
    const cookiesAccepted = localStorage.getItem('cookiesAccepted');
    
    if (!cookiesAccepted) {
      // Mostrar banner após 2 segundos
      setTimeout(() => {
        cookieBanner.classList.add('show');
      }, 2000);
    }

    // Aceitar cookies
    acceptCookies.addEventListener('click', () => {
      localStorage.setItem('cookiesAccepted', 'true');
      cookieBanner.classList.remove('show');
      // Aqui você pode adicionar código para inicializar Google Analytics, etc.
    });

    // Rejeitar cookies
    rejectCookies.addEventListener('click', () => {
      localStorage.setItem('cookiesAccepted', 'false');
      cookieBanner.classList.remove('show');
    });

    // Link para política de privacidade
    privacyPolicy.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Política de Privacidade: Este site utiliza cookies para melhorar a experiência do usuário. Os dados coletados são anônimos e usados apenas para fins estatísticos.');
    });
  }

  // Links do rodapé
  document.getElementById('footerPrivacyPolicy').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Política de Privacidade: Seus dados estão seguros conosco. Coletamos apenas informações necessárias para fornecer nossos serviços educacionais.');
  });

  document.getElementById('footerCookiePolicy').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Política de Cookies: Utilizamos cookies essenciais para o funcionamento do site e cookies de análise para melhorar nossos serviços.');
  });

  // Inicializar banner de cookies
  initCookieBanner();
});