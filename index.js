<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>União do Império - Sistema de Relatórios</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: #ffffff;
      min-height: 100vh;
      color: #000000;
    }

    /* Loading Screen */
    #loading {
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      background: linear-gradient(135deg, #000000 0%, #333333 100%);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: white;
      font-size: 1.8rem;
      font-weight: 600;
      z-index: 1000;
      transition: all 0.8s ease;
    }
    
    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      background: rgba(255,255,255,0.95);
      padding: 3rem;
      border-radius: 20px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
      border: 3px solid #000000;
    }
    
    .loading-logo {
      font-size: 3rem;
      margin-bottom: 1rem;
      color: #000000;
      animation: pulse 2s ease-in-out infinite alternate;
    }
    
    .loading-title {
      font-size: 1.5rem;
      color: #000000;
      margin-bottom: 0.5rem;
      text-align: center;
    }
    
    .loading-subtitle {
      font-size: 1rem;
      color: #666666;
      margin-bottom: 2rem;
      text-align: center;
    }
    
    .spinner {
      position: relative;
      width: 80px;
      height: 80px;
      margin-bottom: 1.5rem;
    }
    
    .spinner::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border: 4px solid transparent;
      border-top: 4px solid #000000;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
    
    .spinner::after {
      content: '';
      position: absolute;
      top: 10px;
      left: 10px;
      width: calc(100% - 20px);
      height: calc(100% - 20px);
      border: 4px solid transparent;
      border-bottom: 4px solid #666666;
      border-radius: 50%;
      animation: spin 1.5s linear infinite reverse;
    }
    
    .loading-progress {
      width: 200px;
      height: 6px;
      background: #e9ecef;
      border-radius: 3px;
      overflow: hidden;
      margin-bottom: 1rem;
    }
    
    .loading-bar {
      height: 100%;
      background: linear-gradient(90deg, #000000, #333333, #000000);
      background-size: 200% 100%;
      animation: loading 2s ease-in-out infinite;
      border-radius: 3px;
    }
    
    .loading-text {
      color: #000000;
      font-size: 1rem;
      font-weight: 500;
    }
    
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    @keyframes pulse {
      0% { transform: scale(1); }
      100% { transform: scale(1.1); }
    }
    
    @keyframes loading {
      0% { transform: translateX(-100%); }
      50% { transform: translateX(0%); }
      100% { transform: translateX(100%); }
    }
    
    @keyframes fadeInOut {
      0%, 100% { opacity: 0.6; }
      50% { opacity: 1; }
    }

    /* Login Screen */
    #login-screen {
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      background: rgba(0, 0, 0, 0.9);
      display: none;
      justify-content: center;
      align-items: center;
      z-index: 999;
    }
    
    .login-card {
      background: white;
      padding: 3rem;
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      text-align: center;
      border: 2px solid #000000;
      min-width: 400px;
    }
    
    .login-title {
      font-size: 2rem;
      margin-bottom: 1rem;
      color: #000000;
      font-weight: bold;
    }
    
    .discord-btn {
      background: #000000;
      color: white;
      padding: 15px 30px;
      border: none;
      border-radius: 8px;
      font-size: 1.1rem;
      cursor: pointer;
      transition: all 0.3s ease;
      font-weight: 600;
    }
    
    .discord-btn:hover {
      background: #333333;
      transform: translateY(-2px);
    }

    /* Main Content */
    #main-content {
      display: none;
    }

    /* Header */
    .header {
      background: #000000;
      color: white;
      padding: 2rem;
      text-align: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .header h1 {
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
      font-weight: bold;
    }
    
    .header p {
      font-size: 1.1rem;
      opacity: 0.9;
    }

    /* User Info */
    .user-info {
      background: white;
      padding: 1rem 2rem;
      border-bottom: 2px solid #000000;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .user-welcome {
      font-weight: 600;
      color: #000000;
    }
    
    .logout-btn {
      background: transparent;
      color: #000000;
      border: 2px solid #000000;
      padding: 8px 16px;
      border-radius: 5px;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .logout-btn:hover {
      background: #000000;
      color: white;
    }

    /* Navigation */
    .nav-tabs {
      background: white;
      display: flex;
      border-bottom: 2px solid #000000;
    }
    
    .nav-tab {
      flex: 1;
      padding: 1rem;
      text-align: center;
      background: white;
      border: none;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      color: #000000;
      border-right: 1px solid #000000;
      transition: all 0.3s ease;
    }
    
    .nav-tab:last-child {
      border-right: none;
    }
    
    .nav-tab.active {
      background: #000000;
      color: white;
    }
    
    .nav-tab:hover:not(.active) {
      background: #f8f9fa;
    }

    /* Content Area */
    .content {
      padding: 2rem;
      min-height: calc(100vh - 300px);
    }
    
    .tab-content {
      display: none;
    }
    
    .tab-content.active {
      display: block;
    }

    /* Report Form */
    .report-form {
      background: white;
      padding: 2rem;
      border-radius: 10px;
      border: 2px solid #000000;
      margin-bottom: 2rem;
    }
    
    .form-group {
      margin-bottom: 1.5rem;
    }
    
    .form-label {
      display: block;
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: #000000;
    }
    
    .form-input, .form-textarea, .form-select {
      width: 100%;
      padding: 12px;
      border: 2px solid #000000;
      border-radius: 5px;
      font-size: 1rem;
      background: white;
      color: #000000;
    }
    
    .form-textarea {
      min-height: 100px;
      resize: vertical;
    }
    
    .form-input:focus, .form-textarea:focus, .form-select:focus {
      outline: none;
      border-color: #333333;
    }

    /* Buttons */
    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 5px;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;
      font-weight: 600;
      margin-right: 10px;
    }
    
    .btn-primary {
      background: #000000;
      color: white;
    }
    
    .btn-primary:hover {
      background: #333333;
    }
    
    .btn-success {
      background: #28a745;
      color: white;
    }
    
    .btn-success:hover {
      background: #218838;
    }
    
    .btn-danger {
      background: #dc3545;
      color: white;
    }
    
    .btn-danger:hover {
      background: #c82333;
    }

    /* Report Card */
    .report-card {
      background: white;
      border: 2px solid #000000;
      border-radius: 10px;
      padding: 1.5rem;
      margin-bottom: 1rem;
      transition: all 0.3s ease;
    }
    
    .report-card:hover {
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }
    
    .report-header {
      display: flex;
      justify-content: between;
      align-items: center;
      margin-bottom: 1rem;
      padding-bottom: 0.5rem;
      border-bottom: 1px solid #e9ecef;
    }
    
    .report-title {
      font-size: 1.3rem;
      font-weight: bold;
      color: #000000;
    }
    
    .report-status {
      padding: 5px 15px;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 600;
      margin-left: auto;
    }
    
    .status-pending {
      background: #fff3cd;
      color: #856404;
      border: 1px solid #ffeaa7;
    }
    
    .status-approved {
      background: #d4edda;
      color: #155724;
      border: 1px solid #c3e6cb;
    }
    
    .status-rejected {
      background: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
    }
    
    .report-info {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1rem;
      margin-bottom: 1rem;
    }
    
    .info-item {
      padding: 0.5rem 0;
    }
    
    .info-label {
      font-weight: 600;
      color: #000000;
    }
    
    .info-value {
      color: #333333;
      margin-top: 2px;
    }
    
    .report-actions {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid #e9ecef;
    }

    /* Sessions */
    .session-item {
      background: white;
      border: 2px solid #000000;
      border-radius: 8px;
      padding: 1rem;
      margin-bottom: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .session-item:hover {
      box-shadow: 0 3px 10px rgba(0,0,0,0.1);
    }
    
    .session-title {
      font-weight: bold;
      color: #000000;
      margin-bottom: 0.5rem;
    }
    
    .session-info {
      color: #333333;
      font-size: 0.9rem;
    }

    /* Modal */
    .modal {
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      background: rgba(0,0,0,0.5);
      display: none;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }
    
    .modal-content {
      background: white;
      padding: 2rem;
      border-radius: 10px;
      border: 2px solid #000000;
      max-width: 600px;
      width: 90%;
      max-height: 80vh;
      overflow-y: auto;
    }
    
    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      padding-bottom: 0.5rem;
      border-bottom: 1px solid #e9ecef;
    }
    
    .modal-title {
      font-size: 1.5rem;
      font-weight: bold;
      color: #000000;
    }
    
    .close-btn {
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      color: #000000;
    }

    /* Footer */
    .footer {
      background: #000000;
      color: white;
      text-align: center;
      padding: 1rem;
      margin-top: 2rem;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .nav-tabs {
        flex-direction: column;
      }
      
      .nav-tab {
        border-right: none;
        border-bottom: 1px solid #000000;
      }
      
      .report-info {
        grid-template-columns: 1fr;
      }
      
      .report-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }
      
      .report-status {
        margin-left: 0;
      }
    }
  </style>
</head>
<body>
  <!-- Loading Screen -->
  <div id="loading">
    <div class="loading-container">
      <div class="loading-logo">👑</div>
      <div class="loading-title">União do Império</div>
      <div class="loading-subtitle">Sistema de Relatórios</div>
      <div class="spinner"></div>
      <div class="loading-text">Carregando...</div>
    </div>
  </div>

  <script>
    // Script inline para garantir que funcione
    setTimeout(function() {
      document.getElementById('loading').style.display = 'none';
      document.getElementById('login-screen').style.display = 'flex';
    }, 3000);

    // Dados simulados
    let currentUser = null;
    let relatorios = [];
    let webhookUrl = 'https://discord.com/api/webhooks/1415177490745262162/CzNhSM3idoSux3ELPeXrkDM9Qrr--d1lzQ8VYgG08PhFUgRlvxOdWaAtu1bdVwjlGDHC';
    
    // Usuários autorizados - IDS REAIS
    const usuariosAutorizados = [
      { id: '1335998558968741972', nome: 'SilvaxXZ' },
      { id: '728631144949743637', nome: 'IM !lucasss' },
      { id: 'be_espindola_imperador', nome: 'Imperador Bento' },
      { id: '767111465165258803', nome: 'Imperador' },
      { id: '1374130873452200068', nome: 'Bento' },
      { id: '1171224066661822566', nome: 'iAM' }
    ];

    // Função de login - DEFINIDA AQUI NO INÍCIO
    function loginDiscord() {
      const entrada = prompt('Digite seu ID do Discord ou username para entrar:');
      
      if (!entrada) {
        return;
      }
      
      // Procurar por ID ou nome
      const usuario = usuariosAutorizados.find(u => 
        u.id === entrada || 
        u.nome.toLowerCase().includes(entrada.toLowerCase()) ||
        entrada.toLowerCase().includes(u.nome.toLowerCase())
      );
      
      if (usuario) {
        currentUser = usuario;
        document.getElementById('username').textContent = usuario.nome;
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
        carregarRelatorios();
        
        // Configurar data atual
        const hoje = new Date().toISOString().split('T')[0];
        document.getElementById('data').value = hoje;
        document.getElementById('webhook-url').value = webhookUrl;
        
        alert(`✅ Bem-vindo, ${usuario.nome}!`);
      } else {
        alert(`❌ Usuário não autorizado!

🔹 Usuários autorizados:
• SilvaxXZ (ID: 1335998558968741972)
• IM !lucasss (ID: 728631144949743637)  
• Imperador Bento
• Imperador
• Bento
• iAM

💡 Você pode digitar o ID ou parte do nome de usuário`);
      }
    }

    function logout() {
      currentUser = null;
      document.getElementById('main-content').style.display = 'none';
      document.getElementById('login-screen').style.display = 'flex';
    }
  </script>

  <!-- Login Screen -->
  <div id="login-screen">
    <div class="login-card">
      <h2 class="login-title">União do Império</h2>
      <p style="margin-bottom: 2rem; color: #666;">Faça login com Discord para acessar o sistema</p>
      <button class="discord-btn" onclick="loginDiscord()">
        🎮 Entrar com Discord
      </button>
    </div>
  </div>

  <!-- Main Content -->
  <div id="main-content">
    <!-- Header -->
    <div class="header">
      <h1>União do Império</h1>
      <p>Sistema de Relatórios e Gestão</p>
    </div>

    <!-- User Info -->
    <div class="user-info">
      <div class="user-welcome">Bem-vindo, <span id="username">Usuário</span>!</div>
      <button class="logout-btn" onclick="logout()">Sair</button>
    </div>

    <!-- Navigation -->
    <div class="nav-tabs">
      <button class="nav-tab active" onclick="showTab('criar')">Criar Relatório</button>
      <button class="nav-tab" onclick="showTab('visualizar')">Visualizar Relatórios</button>
      <button class="nav-tab" onclick="showTab('sessoes')">Sessões</button>
      <button class="nav-tab" onclick="showTab('webhook')">Webhook</button>
    </div>

    <!-- Content -->
    <div class="content">
      <!-- Criar Relatório -->
      <div id="tab-criar" class="tab-content active">
        <div class="report-form">
          <h2 style="margin-bottom: 1.5rem; color: #000;">📋 Criar Novo Relatório</h2>
          
          <div class="form-group">
            <label class="form-label">Participantes (IDs do Discord):</label>
            <input type="text" class="form-input" id="participantes" placeholder="767111465165258803, 1374130873452200068...">
          </div>
          
          <div class="form-group">
            <label class="form-label">Presença do Imperador:</label>
            <select class="form-select" id="presenca-imperador">
              <option value="Sim">Sim</option>
              <option value="Não">Não</option>
            </select>
          </div>
          
          <div class="form-group">
            <label class="form-label">Assunto:</label>
            <textarea class="form-textarea" id="assunto" placeholder="Descreva o assunto discutido..."></textarea>
          </div>
          
          <div class="form-group">
            <label class="form-label">Decisão:</label>
            <textarea class="form-textarea" id="decisao" placeholder="Descreva a decisão tomada..."></textarea>
          </div>
          
          <div class="form-group">
            <label class="form-label">Teve votação?</label>
            <select class="form-select" id="votacao" onchange="toggleVotacao()">
              <option value="Não">Não</option>
              <option value="Sim">Sim</option>
            </select>
          </div>
          
          <div class="form-group" id="porcentagem-group" style="display: none;">
            <label class="form-label">Porcentagem de aprovação:</label>
            <input type="number" class="form-input" id="porcentagem" min="0" max="100" placeholder="75">
          </div>
          
          <div class="form-group">
            <label class="form-label">Data:</label>
            <input type="date" class="form-input" id="data">
          </div>
          
          <div class="form-group">
            <label class="form-label">Horário de Início:</label>
            <input type="time" class="form-input" id="inicio">
          </div>
          
          <div class="form-group">
            <label class="form-label">Horário de Finalização:</label>
            <input type="time" class="form-input" id="fim">
          </div>
          
          <button class="btn btn-primary" onclick="criarRelatorio()">
            ✅ Criar Relatório
          </button>
        </div>
      </div>

      <!-- Visualizar Relatórios -->
      <div id="tab-visualizar" class="tab-content">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
          <h2 style="color: #000;">📊 Relatórios</h2>
          <button class="btn btn-primary" onclick="carregarRelatorios()">🔄 Atualizar</button>
        </div>
        <div id="relatorios-lista">
          <!-- Relatórios serão carregados aqui -->
        </div>
      </div>

      <!-- Sessões -->
      <div id="tab-sessoes" class="tab-content">
        <h2 style="margin-bottom: 2rem; color: #000;">💬 Sessões</h2>
        <div class="session-item" onclick="iniciarSessao('imperador')">
          <div class="session-title">👑 Falar com o Imperador</div>
          <div class="session-info">Iniciar uma conversa direta com o Imperador</div>
        </div>
        <div class="session-item" onclick="iniciarSessao('conselho')">
          <div class="session-title">🏛️ Conselho do Império</div>
          <div class="session-info">Participar de uma sessão do conselho</div>
        </div>
        <div class="session-item" onclick="iniciarSessao('tribunal')">
          <div class="session-title">⚖️ Tribunal Penal</div>
          <div class="session-info">Acessar o sistema do tribunal</div>
        </div>
      </div>

      <!-- Webhook -->
      <div id="tab-webhook" class="tab-content">
        <div class="report-form">
          <h2 style="margin-bottom: 1.5rem; color: #000;">🔗 Configurar Webhook</h2>
          
          <div class="form-group">
            <label class="form-label">URL do Webhook:</label>
            <input type="url" class="form-input" id="webhook-url" placeholder="https://discord.com/api/webhooks/...">
          </div>
          
          <div class="form-group">
            <label class="form-label">Mensagem de teste:</label>
            <textarea class="form-textarea" id="webhook-message" placeholder="Mensagem para testar o webhook...">Sistema do Império - Teste de webhook funcionando!</textarea>
          </div>
          
          <button class="btn btn-primary" onclick="testarWebhook()">
            📤 Enviar Teste
          </button>
          <button class="btn btn-success" onclick="salvarWebhook()">
            💾 Salvar Configuração
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal para detalhes do relatório -->
  <div id="modal-relatorio" class="modal">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title">Detalhes do Relatório</h3>
        <button class="close-btn" onclick="fecharModal()">&times;</button>
      </div>
      <div id="modal-body">
        <!-- Conteúdo será inserido dinamicamente -->
      </div>
    </div>
  </div>

  <!-- Footer -->
  <div class="footer">
    <p>© 2025 União do Império - Sistema de Relatórios v2.0</p>
  </div>

  <script>
    // Loading e inicialização - VERSÃO SIMPLES
    document.addEventListener('DOMContentLoaded', function() {
      // Esconder loading após 3 segundos
      setTimeout(function() {
        document.getElementById('loading').style.display = 'none';
        document.getElementById('login-screen').style.display = 'flex';
      }, 3000);
    });

    // Navegação entre tabs
    function showTab(tabName) {
      // Remover active de todas as tabs
      document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
      
      // Ativar tab selecionada
      event.target.classList.add('active');
      document.getElementById(`tab-${tabName}`).classList.add('active');
    }

    // Toggle da porcentagem de votação
    function toggleVotacao() {
      const votacao = document.getElementById('votacao').value;
      const porcentagemGroup = document.getElementById('porcentagem-group');
      porcentagemGroup.style.display = votacao === 'Sim' ? 'block' : 'none