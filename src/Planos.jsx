import { Check, ChevronRight, ExternalLink } from 'lucide-react';
import './Planos.css';

const PLANOS = [
  {
    nome: 'Amas Prático',
    descricao: 'Uma opção acessível para começar a cuidar da saúde com economia.',
    beneficios: ['Consultas e exames com valores reduzidos', 'Desconto em exames especializados', 'Odontologia e assistência funeral inclusas'],
  },
  {
    nome: 'Amas Bem-Estar',
    descricao: 'Cuidado ampliado para saúde física, emocional e qualidade de vida.',
    destaque: true,
    beneficios: ['Consultas e exames com condições especiais', 'Benefícios em exames de imagem selecionados', 'Mais sessões de psicologia, odontologia e assistência funeral'],
  },
  {
    nome: 'Amas Família Plus',
    descricao: 'Benefícios pensados para ampliar o cuidado de toda a família.',
    beneficios: ['Consultas básicas em 14 especialidades', 'Exames laboratoriais básicos incluídos', 'Descontos em exames especializados, odontologia e assistência funeral'],
  },
];

export default function AmasPlanosPage({ setPaginaAtiva }) {
  return (
    <main className="amas-plans">
      <section className="amas-plans__hero" aria-labelledby="plans-title">
        <img className="amas-plans__hero-image" src="/planos-rede-apice.jpg" alt="Estrutura da Ápice Saúde" />
        <div className="amas-plans__container amas-plans__hero-content">
          <nav className="amas-plans__breadcrumb" aria-label="Navegação estrutural">
            <button type="button" onClick={() => setPaginaAtiva('inicio')}>Início</button>
            <ChevronRight size={12} aria-hidden="true" /><span>Cartão Amas</span>
          </nav>
          <p className="amas-plans__eyebrow">Cartão Amas</p>
          <h1 id="plans-title">Planos Cartão Amas</h1>
          <p className="amas-plans__hero-description">Conheça opções para cuidar da sua saúde e da sua família com acesso facilitado a consultas, exames e benefícios.</p>
        </div>
      </section>
      <section className="amas-plans__section" aria-labelledby="plans-options">
        <div className="amas-plans__container">
          <div className="amas-plans__intro">
            <p className="amas-plans__eyebrow">Opções de cuidado</p>
            <h2 id="plans-options">Encontre um plano para o seu momento</h2>
            <p>Confira uma visão resumida dos planos atuais do Cartão Amas.</p>
          </div>
          <div className="amas-plans__cards">
            {PLANOS.map((plano) => (
              <article key={plano.nome} className={`amas-plans__card${plano.destaque ? ' amas-plans__card--featured' : ''}`}>
                <div className="amas-plans__card-top">
                  <p className="amas-plans__category">Plano de benefícios</p>
                  {plano.destaque && <span className="amas-plans__badge">Destaque</span>}
                </div>
                <h3>{plano.nome}</h3>
                <p className="amas-plans__description">{plano.descricao}</p>
                <ul className="amas-plans__benefits">
                  {plano.beneficios.map((beneficio) => (
                    <li key={beneficio}><span className="amas-plans__check"><Check size={12} aria-hidden="true" /></span><span>{beneficio}</span></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="amas-plans__callout">
            <div>
              <h2>Quer conhecer valores e condições?</h2>
              <p>Consulte as informações completas e atualizadas no comparativo das assistências do Cartão Amas.</p>
            </div>
            <a className="amas-plans__button" href="/2026_12_Novos_Planos_Comparativo_das_Assistencias.pdf" target="_blank" rel="noopener noreferrer">Ver planos completos <ExternalLink size={16} aria-hidden="true" /></a>
          </div>
          <p className="amas-plans__disclaimer">Benefícios, valores, carências e condições podem ser alterados. Confirme sempre as informações no canal oficial do Cartão Amas.</p>
        </div>
      </section>
    </main>
  );
}
