import React from 'react';
import { Heart, Phone, AlertCircle, Shield, Users, BookOpen } from 'lucide-react';

export function HelpSection() {
  const preventionTips = [
    {
      icon: <BookOpen />,
      title: 'Infórmate',
      description: 'El conocimiento es la mejor herramienta de prevención. Aprende sobre los riesgos reales.',
    },
    {
      icon: <Users />,
      title: 'Habla con confianza',
      description: 'Conversa abiertamente con personas de confianza sobre tus dudas y experiencias.',
    },
    {
      icon: <Shield />,
      title: 'Establece límites',
      description: 'Define tus límites personales y no tengas miedo de decir "no".',
    },
    {
      icon: <Heart />,
      title: 'Cuida tu bienestar',
      description: 'Prioriza tu salud mental y física. Busca ayuda si sientes que la necesitas.',
    },
  ];

  const warningSignals = [
    'Consumo cada vez más frecuente o en mayor cantidad',
    'Dificultad para cumplir con responsabilidades',
    'Aislamiento social o cambios en las amistades',
    'Necesidad de consumir para sentirte bien',
    'Problemas de memoria o concentración',
    'Cambios drásticos de humor o comportamiento',
    'Mentiras frecuentes sobre el consumo',
    'Pérdida de interés en actividades que antes disfrutabas',
  ];

  const helpResources = [
    {
      title: 'Línea Nacional de Prevención',
      phone: '01-8000-112-439',
      description: 'Atención 24/7, confidencial y gratuita',
      color: '#00FF9D',
    },
    {
      title: 'Programa de Reducción de Daños',
      phone: '01-8000-918-080',
      description: 'Información sobre uso más seguro',
      color: '#3AC8FF',
    },
    {
      title: 'Apoyo Psicológico',
      phone: '018000-910588',
      description: 'Línea de crisis emocional',
      color: '#A84EFF',
    },
  ];

  return (
    <section className="relative min-h-screen py-20 px-4">
      {/* Background */}
      <div className="absolute inset-0 space-bg opacity-50"></div>
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-[#00FF9D] rounded-full blur-[150px] opacity-10"></div>
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-[#3AC8FF] rounded-full blur-[150px] opacity-10"></div>

      <div className="relative z-10 container mx-auto max-w-6xl">
        {/* Title */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#00FF9D] to-[#3AC8FF] rounded-full flex items-center justify-center neon-glow-green">
              <Heart size={40} />
            </div>
          </div>
          <h2 className="neon-text-green mb-4">Centro de Ayuda y Prevención</h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Estamos aquí para apoyarte. La prevención y la ayuda temprana pueden marcar la diferencia.
          </p>
        </div>

        {/* Prevention tips */}
        <div className="mb-16">
          <h3 className="text-center text-[#3AC8FF] mb-8">Consejos de Prevención</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {preventionTips.map((tip, index) => (
              <div
                key={index}
                className="glass-card rounded-xl p-6 neon-border-cyan hover:scale-105 transition-all duration-300 animate-slide-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-[#3AC8FF]/20 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-[#3AC8FF]">{tip.icon}</div>
                </div>
                <h4 className="text-[#3AC8FF] mb-2">{tip.title}</h4>
                <p className="text-sm text-white/70">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Warning signals */}
        <div className="mb-16">
          <div className="glass-card rounded-2xl p-8 neon-border-magenta">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-[#FFD93D]/20 rounded-full flex items-center justify-center">
                <AlertCircle size={32} className="text-[#FFD93D]" />
              </div>
              <div>
                <h3 className="text-[#FFD93D]">Señales de Alerta</h3>
                <p className="text-white/70">Identifica cuando el consumo se vuelve problemático</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {warningSignals.map((signal, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#FFD93D] mt-2 flex-shrink-0"></div>
                  <p className="text-white/80">{signal}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Help resources */}
        <div className="mb-12">
          <h3 className="text-center text-[#00FF9D] mb-8">Recursos de Apoyo</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {helpResources.map((resource, index) => (
              <div
                key={index}
                className="glass-card rounded-xl p-6 hover:scale-105 transition-all duration-300"
                style={{
                  borderColor: `${resource.color}60`,
                  boxShadow: `0 0 20px ${resource.color}20`
                }}
              >
                <div className="flex items-center justify-center mb-4">
                  <Phone size={32} style={{ color: resource.color }} />
                </div>
                <h4 className="text-center mb-2" style={{ color: resource.color }}>
                  {resource.title}
                </h4>
                <p className="text-center text-2xl mb-3" style={{ color: resource.color }}>
                  {resource.phone}
                </p>
                <p className="text-sm text-center text-white/70">{resource.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Important message */}
        <div className="text-center">
          <div className="inline-block glass-card rounded-xl p-6 neon-border-green max-w-3xl">
            <h4 className="text-[#00FF9D] mb-3">Recuerda</h4>
            <p className="text-white/80">
              Buscar ayuda es un signo de fortaleza, no de debilidad. No estás solo/a. 
              La información que encuentras aquí no reemplaza el consejo médico profesional. 
              Si tú o alguien que conoces está luchando con el consumo de sustancias, 
              por favor busca ayuda de un profesional de la salud.
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-white/50 max-w-4xl mx-auto">
            <strong>Aviso importante:</strong> Esta plataforma tiene fines educativos y de prevención. 
            No promociona ni incentiva el consumo de sustancias psicoactivas. Si experimentas una 
            emergencia médica, llama inmediatamente a servicios de emergencia (123 en Colombia).
          </p>
        </div>
      </div>
    </section>
  );
}
