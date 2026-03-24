import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

/* ─── SVG Icon Components (Lucide-style, stroke-based) ── */
function BriefcaseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function NewspaperIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
      <path d="M18 14h-8" />
      <path d="M15 18h-5" />
      <path d="M10 6h8v4h-8V6Z" />
    </svg>
  );
}

function CarIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}

function WrenchIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
    </svg>
  );
}

function BrainIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
      <path d="M12 18v-5" />
    </svg>
  );
}

const categories = [
  {
    title: '\uBD80\uC5C5',
    icon: BriefcaseIcon,
    count: 7,
    description: '\uC2A4\uD399\uC5C5, \uB9C1\uCEE4\uB9AC\uC5B4, \uCF54\uB4DC\uC787 \uBA58\uD1A0\uB9C1 \uC790\uB3D9\uD654',
    link: '/docs/\uBD80\uC5C5/\uC2A4\uD399\uC5C5-\uBA58\uD1A0-\uC8FC\uAC04-\uC815\uC0B0-\uC790\uB3D9\uD654',
    accentColor: 'var(--accent-sidehustle)',
    iconBg: 'rgba(240, 68, 82, 0.08)',
    iconColor: '#f04452',
  },
  {
    title: '\uB274\uC2A4\uC218\uC9D1',
    icon: NewspaperIcon,
    count: 3,
    description: 'Tesla \uB274\uC2A4 \uC218\uC9D1 \uBC0F \uC544\uCE68/\uC800\uB141 \uBE0C\uB9AC\uD551',
    link: '/docs/\uB274\uC2A4\uC218\uC9D1/tesla-\uB274\uC2A4-\uC218\uC9D1\uAE30',
    accentColor: 'var(--accent-news)',
    iconBg: 'rgba(49, 130, 246, 0.08)',
    iconColor: '#3182f6',
  },
  {
    title: '\uC77C\uC0C1',
    icon: CarIcon,
    count: 5,
    description: 'Tesla \uCC28\uB7C9 \uAD00\uB9AC, \uD487\uC0B4 \uD68C\uBE44 \uC790\uB3D9\uD654',
    link: '/docs/\uC77C\uC0C1/tesla-\uCEE4\uB9E8\uB4DC',
    accentColor: 'var(--accent-daily)',
    iconBg: 'rgba(0, 196, 113, 0.08)',
    iconColor: '#00c471',
  },
  {
    title: 'etc',
    icon: WrenchIcon,
    count: 1,
    description: 'n8n \uBC31\uC5C5 \uB4F1 \uC720\uD2F8\uB9AC\uD2F0',
    link: '/docs/etc/n8n-\uC6CC\uD06C\uD50C\uB85C\uC6B0-\uBC31\uC5C5-v2',
    accentColor: 'var(--accent-etc)',
    iconBg: 'rgba(139, 149, 161, 0.08)',
    iconColor: '#8b95a1',
  },
  {
    title: 'Reference',
    icon: BrainIcon,
    count: 4,
    description: 'RAG, AI Agent \uB808\uD37C\uB7F0\uC2A4 \uC544\uD0A4\uD14D\uCC98',
    link: '/docs/reference/agentic-rag-multi-tool-router',
    accentColor: 'var(--accent-reference)',
    iconBg: 'rgba(139, 92, 246, 0.08)',
    iconColor: '#8b5cf6',
  },
];

const stats = [
  {label: '\uC6CC\uD06C\uD50C\uB85C\uC6B0', value: '20'},
  {label: '\uD65C\uC131', value: '13'},
  {label: '\uCE74\uD14C\uACE0\uB9AC', value: '5'},
  {label: '\uCD1D \uB178\uB4DC', value: '300+'},
];

function Hero() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">n8n Workflows</h1>
        <p className="hero-subtitle">
          개인 자동화 워크플로우 문서 허브
        </p>
        <p className="hero-description">
          멘토링 자동화부터 Tesla 차량 관리, 뉴스 브리핑까지.<br />
          모든 n8n 워크플로우의 구조, 트리거, 노드 흐름을 한눈에.
        </p>
        <div className="hero-actions">
          <Link className="hero-btn hero-btn--primary" to="/docs">
            워크플로우 탐색
          </Link>
          <Link
            className="hero-btn hero-btn--secondary"
            to="https://github.com/jangwonyoon/claude-code-vault"
          >
            GitHub
          </Link>
        </div>
      </div>
      <div className="hero-stats">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-item">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Categories() {
  return (
    <div className="categories-section">
      <div className="categories-grid">
        {categories.map((cat) => {
          const IconComponent = cat.icon;
          return (
            <Link key={cat.title} to={cat.link} className="category-card">
              <div className="category-card__header">
                <span
                  className="category-card__icon"
                  style={{background: cat.iconBg, color: cat.iconColor}}
                >
                  <IconComponent />
                </span>
                <span className="category-card__count">{cat.count}</span>
              </div>
              <h3 className="category-card__title">{cat.title}</h3>
              <p className="category-card__desc">{cat.description}</p>
              <div
                className="category-card__accent"
                style={{backgroundColor: cat.accentColor}}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function Home(): React.ReactElement {
  return (
    <Layout description="n8n 워크플로우 문서 허브">
      <main className="home-main">
        <Hero />
        <Categories />
      </main>
    </Layout>
  );
}
