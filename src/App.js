import React from 'react';
import './App.css';
import { 
  Briefcase, 
  Smartphone, 
  FileText, 
  Calculator, 
  TrendingUp, 
  MessageSquare, 
  Palette, 
  Lock, 
  Unlock, 
  Shield, 
  Mail,
  Phone,
  MapPin,
  Check,
  Zap,
  Users,
  Award,
  Clock,
  Instagram,
  AlertCircle,
  Search
} from 'lucide-react';

const WHATSAPP_NUMBER = '5588982340081';

const whatsappLink = (message) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

function App() {
  return (
    <div className="App min-h-screen bg-slate-950">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img
  src="/1798174137450.png"
  alt="Logo Tavares Tech Hub"
  className="w-10 h-10 object-contain"
/>

            <h1 className="text-lg md:text-xl font-bold text-blue-900">Tavares Tech Hub</h1>
          </div>
          <a
            href={whatsappLink('Olá! Gostaria de saber mais sobre os serviços.')}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors text-sm md:text-base font-medium flex items-center gap-2"
            data-testid="header-contact-btn"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">Contato</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900 text-white" data-testid="hero-section">

        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight">
              Soluções Inteligentes para Negócios e Smartphones
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">
              Consultoria Estratégica e Assistência Técnica Especializada por Tiago Tavares
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={whatsappLink('Olá Tiago! Gostaria de conhecer melhor seus serviços.')}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-blue-900 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors font-semibold text-lg flex items-center justify-center gap-2"
                data-testid="hero-cta-btn"
              >
                <MessageSquare className="w-5 h-5" />
                Chamar no WhatsApp
              </a>
            </div>

            {/* Horário de Atendimento no Hero */}
            <div className="mt-6 bg-blue-950/60 border border-blue-700/60 rounded-xl p-4 max-w-md mx-auto text-sm text-blue-100 text-left">
              <div className="flex items-center gap-2 font-semibold text-white mb-2 justify-center">
                <Clock className="w-4 h-4 text-blue-300" />
                <span>Atendimento pelo WhatsApp</span>
              </div>
              <p className="text-center">Segunda a sexta: 08:00 às 09:30</p>
              <p className="text-center">Sábado: 14:00 às 17:00</p>
              <p className="text-center">Domingo: 08:00 às 12:00 e 14:00 às 17:00</p>
              <p className="text-center text-xs text-blue-200 mt-2">
                Fora desse horário, deixe sua mensagem que eu respondo no próximo horário de atendimento.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-blue-100">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Massapê-CE</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4" />
                <span>Especialista em Pequenos Negócios</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre o Tiago */}
      <section className="py-12 md:py-16 bg-slate-950 border-b border-slate-800" data-testid="about-section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-200">
            <div className="flex-shrink-0">
              <img
                src="/tiago.jpg"
                alt="Tiago Tavares, fundador do Tavares Tech Hub"
                loading="lazy"
                className="w-36 h-36 md:w-44 md:h-44 rounded-full object-cover object-center border-4 border-blue-900 shadow-md"
              />
            </div>
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                <span>Sobre o Tiago</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Tecnologia na prática para a nossa comunidade
              </h3>
              <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                Sou Tiago Tavares, de Mumbaba de Baixo, Massapê-CE. Estudo Análise e Desenvolvimento de Sistemas e uso inteligência artificial e tecnologia na prática para ajudar pessoas e pequenos negócios da nossa comunidade com celular, contas, documentos e organização digital, sem complicação.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Papelaria Digital - Currículos Profissionais */}
      <section className="py-12 md:py-16 bg-slate-900" data-testid="digital-stationery-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2 text-blue-900 text-blue-900 px-4 py-2 rounded-full mb-4">
              <FileText className="w-5 h-5" />
              <span className="font-semibold">Papelaria Digital</span>
            </div>
            <h3 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
              Currículos Profissionais
            </h3>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Destaque-se no mercado de trabalho com um currículo bem elaborado
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Currículo Premium */}
            <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-blue-900 relative" data-testid="curriculum-premium">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-900 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Mais Completo
                </span>
              </div>
              <div className="text-center mb-6">
                <Award className="w-12 h-12 text-blue-900 mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Premium</h4>
                <p className="text-gray-600 mb-4">Design exclusivo e diferenciado</p>
                <div className="text-4xl font-bold text-blue-900">R$ 20</div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Design moderno e exclusivo</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Revisão de conteúdo</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Formatação profissional</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>2 revisões incluídas</span>
                </li>
              </ul>
              <a
                href={whatsappLink('Olá! Gostaria de solicitar um Currículo Premium.')}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-blue-900 text-white py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold text-center"
                data-testid="curriculum-premium-btn"
              >
                Solicitar Agora
              </a>
            </div>

            {/* Currículo Profissional */}
            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-200" data-testid="curriculum-professional">
              <div className="text-center mb-6">
                <FileText className="w-12 h-12 text-blue-900 mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Profissional</h4>
                <p className="text-gray-600 mb-4">Layout limpo e objetivo</p>
                <div className="text-4xl font-bold text-blue-900">R$ 10</div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Design profissional</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Formatação básica</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>1 revisão incluída</span>
                </li>
              </ul>
              <a
                href={whatsappLink('Olá! Gostaria de solicitar um Currículo Profissional.')}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold text-center"
                data-testid="curriculum-professional-btn"
              >
                Solicitar Agora
              </a>
            </div>

            {/* Currículo Simples */}
            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-200" data-testid="curriculum-simple">
              <div className="text-center mb-6">
                <FileText className="w-12 h-12 text-blue-900 mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Simples</h4>
                <p className="text-gray-600 mb-4">Solução rápida e eficiente</p>
                <div className="text-4xl font-bold text-blue-900">R$ 5</div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Layout básico</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Formatação simples</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Entrega rápida</span>
                </li>
              </ul>
              <a
                href={whatsappLink('Olá! Gostaria de solicitar um Currículo Simples.')}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold text-center"
                data-testid="curriculum-simple-btn"
              >
                Solicitar Agora
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* 2. Serviços Mais Procurados */}
      <section className="py-12 md:py-16 bg-white" data-testid="most-requested-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-10">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-4 py-2 rounded-full mb-4">
              <Zap className="w-5 h-5" />
              <span className="font-semibold">Serviços Mais Procurados</span>
            </div>
            <h3 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
              Soluções Rápidas para o Dia a Dia
            </h3>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Os serviços mais solicitados para celular, contas e divulgação
            </p>
          </div>

          {/* Aviso de Segurança */}
          <div className="max-w-3xl mx-auto mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-sm text-amber-950">
            <AlertCircle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <p>
              Desbloqueio de aparelho e recuperação de senhas e acessos são feitos somente para o próprio dono, com comprovação. Alguns resultados dependem de bancos, operadoras, plataformas ou órgãos públicos.
            </p>
          </div>

          {/* Nota Geral de Preços */}
          <div className="max-w-3xl mx-auto mb-10 bg-blue-50 border border-blue-200 rounded-xl p-4 text-center text-sm text-blue-950">
            <p>
              Os valores marcados como a partir de dependem da avaliação do caso. O valor final e o prazo são combinados antes do início do serviço.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard
              icon={<Lock className="w-8 h-8" />}
              title="Recuperação de Senhas e Acessos"
              description="Recupere o acesso às suas contas: senha esquecida, conta Google bloqueada, WhatsApp tomado por golpe do código de verificação e proteção das contas em caso de celular roubado ou perdido. Valor de R$ 10 a R$ 100 conforme o caso. Recuperação de conta após golpe a partir de R$ 30. Somente para o dono da conta, com comprovação."
              price="A partir de R$ 10"
              whatsappMessage="Olá! Gostaria de saber mais sobre Recuperação de Senhas."
              testId="service-recuperacao-senhas"
            />

            <ServiceCard
              icon={<Zap className="w-8 h-8" />}
              title="Detox Digital e Otimização"
              description="Limpeza de arquivos desnecessários e ajustes para deixar o celular mais leve e rápido"
              price="R$ 10"
              whatsappMessage="Olá! Gostaria de saber mais sobre Detox Digital."
              testId="service-detox-digital"
            />

            <ServiceCard
              icon={<Shield className="w-8 h-8" />}
              title="Detox Digital com Remoção de Vírus (Premium)"
              description="Limpeza completa com remoção de vírus, aplicativos escondidos, anúncios e falsos alertas, deixando o celular mais leve, rápido e seguro."
              price="R$ 25"
              whatsappMessage="Olá! Gostaria de saber mais sobre o Detox Digital com Remoção de Vírus (Premium)."
              testId="service-detox-digital-premium"
              featured
            />

            <ServiceCard
              icon={<Palette className="w-8 h-8" />}
              title="Arte para Posts"
              description="Design profissional para redes sociais"
              price="R$ 10"
              whatsappMessage="Olá! Gostaria de saber mais sobre Arte para Posts."
              testId="service-arte-posts"
            />

            <ServiceCard
              icon={<Search className="w-8 h-8" />}
              title="Pesquisa de preços"
              description="Pesquisa de preços sob consulta"
              whatsappMessage="Olá! Gostaria de saber mais sobre a pesquisa de preços."
              testId="service-pesquisa-precos"
            />
          </div>
        </div>
      </section>
      {/* 3. Soluções Empresariais */}
      <section className="py-12 md:py-16 bg-gray-50" data-testid="business-solutions-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-10">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-4 py-2 rounded-full mb-4">
              <Briefcase className="w-5 h-5" />
              <span className="font-semibold">Soluções Empresariais</span>
            </div>
            <h3 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
              Gestão Estratégica para MEI e Pequenos Negócios
            </h3>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Serviços especializados para organizar, profissionalizar e expandir seu negócio
            </p>
          </div>

          {/* Nota Geral de Preços */}
          <div className="max-w-3xl mx-auto mb-10 bg-blue-50 border border-blue-200 rounded-xl p-4 text-center text-sm text-blue-950">
            <p>
              Os valores marcados como a partir de dependem da avaliação do caso. O valor final e o prazo são combinados antes do início do serviço.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              icon={<Calculator className="w-8 h-8" />}
              title="Consultoria Fiscal"
              description="Orientação prática sobre impostos e obrigações fiscais"
              price="R$ 100"
              whatsappMessage="Olá! Gostaria de saber mais sobre a Consultoria Fiscal."
              testId="service-consultoria-fiscal"
            />

            <ServiceCard
              icon={<Zap className="w-8 h-8" />}
              title="Pacote Imersão Digital"
              description="Presença digital organizada para seu negócio"
              price="R$ 75"
              whatsappMessage="Olá! Gostaria de saber mais sobre o Pacote Imersão Digital."
              testId="service-imersao-digital"
            />

            <ServiceCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="Fluxo de Caixa"
              description="Controle financeiro organizado do dinheiro que entra e sai do negócio no dia a dia"
              price="R$ 70"
              whatsappMessage="Olá! Gostaria de saber mais sobre o Fluxo de Caixa."
              testId="service-fluxo-caixa"
            />

            <ServiceCard
              icon={<Users className="w-8 h-8" />}
              title="Consultoria Administrativa"
              description="Otimização de processos e gestão eficiente"
              price="R$ 50"
              whatsappMessage="Olá! Gostaria de saber mais sobre a Consultoria Administrativa."
              testId="service-consultoria-admin"
            />

            <ServiceCard
              icon={<MessageSquare className="w-8 h-8" />}
              title="WhatsApp Business"
              description="Configuração profissional para vendas"
              price="R$ 60"
              whatsappMessage="Olá! Gostaria de saber mais sobre o WhatsApp Business."
              testId="service-whatsapp-business"
            />

            <ServiceCard
              icon={<Palette className="w-8 h-8" />}
              title="Logotipo + Slogan"
              description="Identidade visual profissional"
              price="R$ 60"
              whatsappMessage="Olá! Gostaria de saber mais sobre Logotipo + Slogan."
              testId="service-logo-slogan"
            />

            <ServiceCard
              icon={<Shield className="w-8 h-8" />}
              title="Regularização MEI/DASN"
              description="Documentação em dia e envio da DASN (declaração anual obrigatória do MEI)"
              price="R$ 40"
              whatsappMessage="Olá! Gostaria de saber mais sobre Regularização MEI/DASN."
              testId="service-mei-dasn"
            />
          </div>
        </div>
      </section>
      {/* 4. Assistência Técnica (Outros Serviços e Desbloqueios no final) */}
      <section className="py-12 md:py-16 bg-white" data-testid="technical-support-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-10">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-4 py-2 rounded-full mb-4">
              <Smartphone className="w-5 h-5" />
              <span className="font-semibold">Assistência Técnica</span>
            </div>
            <h3 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
              Soluções Técnicas em Software e Acessos
            </h3>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Recuperação, desbloqueio e otimização de dispositivos
            </p>
          </div>

          {/* Aviso de Segurança */}
          <div className="max-w-3xl mx-auto mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-sm text-amber-950">
            <AlertCircle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <p>
              Desbloqueio de aparelho e recuperação de senhas e acessos são feitos somente para o próprio dono, com comprovação. Alguns resultados dependem de bancos, operadoras, plataformas ou órgãos públicos.
            </p>
          </div>

          {/* Nota Geral de Preços */}
          <div className="max-w-3xl mx-auto mb-10 bg-blue-50 border border-blue-200 rounded-xl p-4 text-center text-sm text-blue-950">
            <p>
              Os valores marcados como a partir de dependem da avaliação do caso. O valor final e o prazo são combinados antes do início do serviço.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard
              icon={<Shield className="w-8 h-8" />}
              title="Abertura de Contas e Seguros"
              description="Auxílio em cadastros e seguros digitais"
              price="A partir de R$ 25"
              whatsappMessage="Olá! Gostaria de saber mais sobre Abertura de Contas."
              testId="service-abertura-contas"
            />

            <ServiceCard
              icon={<Smartphone className="w-8 h-8" />}
              title="Desbloqueio de Android"
              description="Desbloqueio de aparelhos Android somente com nota fiscal ou autorização expressa do proprietário do aparelho."
              price="R$ 70"
              whatsappMessage="Olá! Gostaria de saber mais sobre Desbloqueio de Android."
              testId="service-desbloqueio-android"
            />

            <ServiceCard
              icon={<Unlock className="w-8 h-8" />}
              title="Desbloqueio de iPhone"
              description="Desbloqueio somente com nota fiscal ou autorização expressa do proprietário do aparelho."
              price="R$ 200"
              whatsappMessage="Olá! Gostaria de saber mais sobre Desbloqueio de iPhone."
              testId="service-desbloqueio-iphone"
              featured
            />
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-blue-900 text-white py-12" data-testid="footer-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Zap className="w-8 h-8" />
              <h4 className="text-2xl font-bold">Tavares Tech Hub</h4>
            </div>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-6">
              Comprometido com a eficiência, inovação e o sucesso dos pequenos negócios de Massapê-CE e região.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div className="text-center">
              <MapPin className="w-6 h-6 mx-auto mb-2 text-blue-300" />
              <h5 className="font-semibold mb-1">Localização</h5>
              <p className="text-blue-100">Mumbaba de Baixo</p>
              <p className="text-blue-100">Massapê-CE</p>
            </div>
            <div className="text-center">
              <Phone className="w-6 h-6 mx-auto mb-2 text-blue-300" />
              <h5 className="font-semibold mb-1">WhatsApp</h5>
              <a 
                href={whatsappLink('Olá! Gostaria de mais informações.')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-100 hover:text-white transition-colors"
                data-testid="footer-whatsapp-link"
              >
                (88) 98234-0081
              </a>
            </div>
            <div className="text-center">
              <Instagram className="w-6 h-6 mx-auto mb-2 text-blue-300" />
              <h5 className="font-semibold mb-1">Instagram</h5>
              <a 
                href="https://instagram.com/tiago.consultoriatech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-100 hover:text-white transition-colors"
                data-testid="footer-instagram-link"
              >
                @tiago.consultoriatech
              </a>
            </div>
            <div className="text-center">
              <Mail className="w-6 h-6 mx-auto mb-2 text-blue-300" />
              <h5 className="font-semibold mb-1">Contato</h5>
              <p className="text-blue-100">Tiago Tavares</p>
              <a
                href="mailto:tiagotavares.marques89@gmail.com"
                className="text-blue-100 hover:text-white transition-colors text-sm break-all"
                data-testid="footer-email-link"
              >
                tiagotavares.marques89@gmail.com
              </a>
            </div>
          </div>

          {/* Horário de Atendimento no Rodapé */}
          <div className="max-w-lg mx-auto mb-8 bg-blue-950/50 border border-blue-800 rounded-xl p-4 text-center text-sm text-blue-100">
            <div className="flex items-center justify-center gap-2 font-semibold text-white mb-2">
              <Clock className="w-4 h-4 text-blue-300" />
              <span>Atendimento pelo WhatsApp</span>
            </div>
            <p>Segunda a sexta: 08:00 às 09:30</p>
            <p>Sábado: 14:00 às 17:00</p>
            <p>Domingo: 08:00 às 12:00 e 14:00 às 17:00</p>
            <p className="text-xs text-blue-200 mt-2">
              Fora desse horário, deixe sua mensagem que eu respondo no próximo horário de atendimento.
            </p>
          </div>

          <div className="text-center pt-8 border-t border-blue-800">
            <p className="text-blue-200">
              © 2026 Tavares Tech Hub. Simplificando a vida através da tecnologia.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const ServiceCard = ({ icon, title, description, price, whatsappMessage, testId, featured }) => {
  return (
    <div 
      className={`bg-white rounded-xl p-6 transition-all hover:shadow-xl ${
        featured ? 'border-2 border-blue-900 shadow-lg' : 'border border-gray-200 shadow-md'
      }`}
      data-testid={testId}
    >
      <div className="text-blue-900 mb-4">{icon}</div>
      <h4 className="text-xl font-bold text-gray-900 mb-2">{title}</h4>
      <p className="text-gray-600 mb-4 text-sm leading-relaxed">{description}</p>
      {price && (
        <div className="text-2xl font-bold text-blue-900 mb-4">{price}</div>
      )}
      <a
        href={whatsappLink(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className={`block w-full py-3 rounded-lg transition-colors font-semibold text-center ${
          featured 
                      ? 'bg-blue-900 text-white hover:bg-blue-800' 
            : 'bg-gray-900 text-white hover:bg-gray-800'
        }`}
        data-testid={`${testId}-btn`}
      >
        Solicitar Serviço
      </a>
    </div>
  );
};

export default App;
