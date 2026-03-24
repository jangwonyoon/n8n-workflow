#!/usr/bin/env npx tsx
/**
 * n8n API에서 워크플로우를 읽어 Docusaurus 마크다운 문서를 자동 생성합니다.
 *
 * - AUTO-GENERATED 마커 내부만 덮어씀 → 수동 작성 영역 보존
 * - 새 워크플로우는 전체 템플릿 생성
 * - archived 워크플로우는 제외
 *
 * 사용법:
 *   npx tsx scripts/generate-docs.ts
 *
 * 환경변수:
 *   N8N_API_URL  - n8n API URL (기본: http://localhost:5678/api/v1)
 *   N8N_API_KEY  - n8n API 키
 */

import * as fs from 'fs';
import * as path from 'path';

const ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(ROOT, 'docs');

const N8N_API_URL = process.env.N8N_API_URL || 'http://localhost:5678/api/v1';
const N8N_API_KEY = process.env.N8N_API_KEY || '';

// ─── 워크플로우 → 카테고리 매핑 ────────────────────────────────
const WORKFLOW_CATEGORIES: Record<string, string> = {
  // 부업
  'UL0lf8T2UGp11KED': '부업',      // 스펙업 멘토 주간 정산
  '0X86OWO9CdQhd4lv': '부업',      // 스펙업 에러 알림
  'KecBR4Mq7VUnT2CK': '부업',      // 스펙업 인증서 테스트
  'BUOwS2MWaNqMQiD8': '부업',      // 네이버 스펙업 AI Agent
  'HdGdueIjVSFd6O6M': '부업',      // 네이버 쿠키 갱신기
  'YLqb4h6rRYUgO7tU': '부업',      // 링커리어 멘토 AI Agent
  'mjl1YL9zv0EcMiw4': '부업',      // 코드잇 이력서 멘토링
  // 뉴스수집
  'uS0xjlFyK8zY0TsH': '뉴스수집',  // Tesla 뉴스 수집기
  'D2e4q4uGSULCmRAI': '뉴스수집',  // 저녁 브리핑
  'MKTGg71mTJQZHDuD': '뉴스수집',  // 아침 브리핑
  // 일상
  'je14YVGVJVJ1PBiF': '일상',      // Tesla 주간 리포트
  'gTYJlGb4aL11bPVT': '일상',      // Tesla 날씨 기반 자동 예열
  'GerVfS0quMfuxB37': '일상',      // Tesla 커맨드
  'XLZmQ49DqNLUdvWi': '일상',      // Tesla 배터리 스케줄러
  'Sdmh0sLJ1X5h702x': '일상',      // Serious FC 회비
  // etc
  'se4jnOExTcs2q4ic': 'etc',       // n8n 백업
  // reference
  '862RK56J4Aa5l4lb': 'reference',  // Agentic RAG
  'EcrrpmJEDC4wMYNq': 'reference',  // RAG Chatbot
  'W2GpFSXybFRmjnls': 'reference',  // RAG with Reranking
  '0oCBBU47RSL9AYSF': 'reference',  // Google Drive → Qdrant
};

const CATEGORY_META: Record<string, { label: string; position: number; description: string }> = {
  '부업':     { label: '부업',     position: 1, description: '멘토링 플랫폼 자동화 (스펙업, 링커리어, 코드잇)' },
  '뉴스수집': { label: '뉴스수집', position: 2, description: 'Tesla 뉴스 수집 및 일일 브리핑' },
  '일상':     { label: '일상',     position: 3, description: 'Tesla 차량 관리, 동호회 등 일상 자동화' },
  'etc':      { label: 'etc',      position: 4, description: '백업, 유틸리티 등 기타 워크플로우' },
  'reference':{ label: 'Reference',position: 5, description: 'RAG, AI Agent 등 레퍼런스 아키텍처' },
};

const AUTO_START = '<!-- AUTO-GENERATED START -->';
const AUTO_END = '<!-- AUTO-GENERATED END -->';

// ─── n8n API helpers ────────────────────────────────────────────

interface N8nNode {
  id: string;
  name: string;
  type: string;
  position: [number, number];
  disabled: boolean;
  credentials?: Record<string, { id: string; name: string }>;
  parameters?: Record<string, unknown>;
}

interface N8nConnection {
  node: string;
  type: string;
  index: number;
}

interface N8nWorkflow {
  id: string;
  name: string;
  active: boolean;
  isArchived: boolean;
  nodes: N8nNode[];
  connections: Record<string, Record<string, N8nConnection[][]>>;
  createdAt: string;
  updatedAt: string;
  tags: { name: string }[];
}

async function fetchWorkflows(): Promise<N8nWorkflow[]> {
  const headers: Record<string, string> = { 'Accept': 'application/json' };
  if (N8N_API_KEY) headers['X-N8N-API-KEY'] = N8N_API_KEY;

  const listRes = await fetch(`${N8N_API_URL}/workflows?limit=100`, { headers });
  if (!listRes.ok) throw new Error(`Failed to list workflows: ${listRes.status}`);
  const listData = await listRes.json() as { data: { id: string; isArchived: boolean }[] };

  const workflows: N8nWorkflow[] = [];
  for (const item of listData.data) {
    if (item.isArchived) continue;
    if (!WORKFLOW_CATEGORIES[item.id]) continue;

    const res = await fetch(`${N8N_API_URL}/workflows/${item.id}`, { headers });
    if (!res.ok) {
      console.warn(`  Skip ${item.id}: ${res.status}`);
      continue;
    }
    const data = await res.json() as N8nWorkflow;
    workflows.push(data);
  }
  return workflows;
}

// ─── Document generation ────────────────────────────────────────

function sanitizeName(name: string): string {
  return name
    .replace(/[^\w가-힣\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .toLowerCase();
}

function getNodeTypeShort(type: string): string {
  return type
    .replace('n8n-nodes-base.', '')
    .replace('@n8n/n8n-nodes-langchain.', 'ai:');
}

function detectTrigger(nodes: N8nNode[]): string {
  const triggers = nodes.filter(n =>
    n.type.includes('Trigger') || n.type.includes('trigger') || n.type.includes('webhook')
  );
  if (triggers.length === 0) return '수동 실행';
  return triggers.map(t => `${t.name} (\`${getNodeTypeShort(t.type)}\`)`).join(', ');
}

function extractCredentials(nodes: N8nNode[]): string[] {
  const creds = new Set<string>();
  for (const node of nodes) {
    if (node.credentials) {
      for (const [type, info] of Object.entries(node.credentials)) {
        creds.add(`${info.name} (\`${type}\`)`);
      }
    }
  }
  return Array.from(creds).sort();
}

function generateMermaid(nodes: N8nNode[], connections: N8nWorkflow['connections']): string {
  const lines: string[] = ['```mermaid', 'graph LR'];

  // Node definitions
  for (const node of nodes) {
    const shortType = getNodeTypeShort(node.type);
    const id = node.id.replace(/[^a-zA-Z0-9_]/g, '_');
    const label = `${node.name}`;

    if (node.type.includes('Trigger') || node.type.includes('trigger')) {
      lines.push(`  ${id}([${label}])`);
    } else if (node.type.includes('code') || node.type.includes('Code')) {
      lines.push(`  ${id}[/${label}/]`);
    } else if (node.type.includes('if') || node.type.includes('If') || node.type.includes('switch') || node.type.includes('Switch')) {
      lines.push(`  ${id}{${label}}`);
    } else {
      lines.push(`  ${id}[${label}]`);
    }
  }

  lines.push('');

  // Connections
  const nodeNameToId = new Map<string, string>();
  for (const node of nodes) {
    nodeNameToId.set(node.name, node.id.replace(/[^a-zA-Z0-9_]/g, '_'));
  }

  for (const [sourceName, outputs] of Object.entries(connections)) {
    const sourceId = nodeNameToId.get(sourceName);
    if (!sourceId) continue;

    for (const [connType, connArrays] of Object.entries(outputs)) {
      for (const connArray of connArrays) {
        for (const conn of connArray) {
          const targetId = nodeNameToId.get(conn.node);
          if (!targetId) continue;
          if (connType === 'main') {
            lines.push(`  ${sourceId} --> ${targetId}`);
          } else {
            lines.push(`  ${sourceId} -.->|${connType}| ${targetId}`);
          }
        }
      }
    }
  }

  lines.push('```');
  return lines.join('\n');
}

function generateNodeTable(nodes: N8nNode[]): string {
  const lines: string[] = [
    '| # | 노드 | 타입 | 상태 |',
    '|---|------|------|------|',
  ];

  const sorted = [...nodes].sort((a, b) => a.position[0] - b.position[0]);
  sorted.forEach((node, i) => {
    const status = node.disabled ? 'disabled' : 'active';
    lines.push(`| ${i + 1} | ${node.name} | \`${getNodeTypeShort(node.type)}\` | ${status} |`);
  });

  return lines.join('\n');
}

function generateAutoContent(wf: N8nWorkflow): string {
  const lines: string[] = [];

  lines.push(`> **ID**: \`${wf.id}\` | **노드**: ${wf.nodes.length}개 | **상태**: ${wf.active ? '활성' : '비활성'}`);
  lines.push('');

  // 트리거
  lines.push('## 트리거');
  lines.push('');
  lines.push(detectTrigger(wf.nodes));
  lines.push('');

  // 플로우차트
  lines.push('## 플로우차트');
  lines.push('');
  lines.push(generateMermaid(wf.nodes, wf.connections));
  lines.push('');

  // 노드 구성
  lines.push('## 노드 구성');
  lines.push('');
  lines.push(generateNodeTable(wf.nodes));
  lines.push('');

  // 크리덴셜
  const creds = extractCredentials(wf.nodes);
  if (creds.length > 0) {
    lines.push('## 크리덴셜');
    lines.push('');
    for (const cred of creds) {
      lines.push(`- ${cred}`);
    }
    lines.push('');
  }

  // 메타 정보
  lines.push('## 메타 정보');
  lines.push('');
  lines.push(`- **생성일**: ${new Date(wf.createdAt).toLocaleDateString('ko-KR')}`);
  lines.push(`- **최종 수정**: ${new Date(wf.updatedAt).toLocaleDateString('ko-KR')}`);
  if (wf.tags.length > 0) {
    lines.push(`- **태그**: ${wf.tags.map(t => t.name).join(', ')}`);
  }

  return lines.join('\n');
}

function generateFullDoc(wf: N8nWorkflow): string {
  const cleanName = wf.name.replace(/[^\w가-힣\s()_-]/g, '').trim();
  const category = WORKFLOW_CATEGORIES[wf.id] || 'etc';

  const parts: string[] = [];

  // Frontmatter
  parts.push('---');
  parts.push(`sidebar_label: "${cleanName}"`);
  parts.push(`title: "${cleanName}"`);
  parts.push(`description: ""`);
  parts.push(`n8n_id: "${wf.id}"`);
  parts.push(`n8n_active: ${wf.active}`);
  parts.push('---');
  parts.push('');
  parts.push(`# ${cleanName}`);
  parts.push('');
  parts.push(AUTO_START);
  parts.push(generateAutoContent(wf));
  parts.push(AUTO_END);
  parts.push('');
  parts.push('## 상세 설명');
  parts.push('');
  parts.push('_워크플로우의 목적, 비즈니스 로직, 주요 흐름을 여기에 작성하세요._');
  parts.push('');
  parts.push('## 트러블슈팅');
  parts.push('');
  parts.push('_알려진 이슈와 해결 방법을 여기에 작성하세요._');
  parts.push('');
  parts.push('## 변경 이력');
  parts.push('');
  parts.push(`| 날짜 | 변경 내용 |`);
  parts.push(`|------|----------|`);
  parts.push(`| ${new Date().toISOString().split('T')[0]} | 초기 문서 생성 |`);
  parts.push('');

  return parts.join('\n');
}

function updateExistingDoc(existingContent: string, wf: N8nWorkflow): string {
  const startIdx = existingContent.indexOf(AUTO_START);
  const endIdx = existingContent.indexOf(AUTO_END);

  if (startIdx === -1 || endIdx === -1) {
    // No markers found, don't overwrite
    console.warn(`  ⚠ No AUTO-GENERATED markers in existing doc for ${wf.name}, skipping auto-update`);
    return existingContent;
  }

  const before = existingContent.substring(0, startIdx);
  const after = existingContent.substring(endIdx + AUTO_END.length);

  return before + AUTO_START + '\n' + generateAutoContent(wf) + '\n' + AUTO_END + after;
}

// ─── Main ───────────────────────────────────────────────────────

async function main() {
  console.log('🔄 n8n 워크플로우 문서 생성 시작...');
  console.log(`  API: ${N8N_API_URL}`);
  console.log('');

  // Create category directories
  for (const [cat, meta] of Object.entries(CATEGORY_META)) {
    const catDir = path.join(DOCS_DIR, cat);
    if (!fs.existsSync(catDir)) {
      fs.mkdirSync(catDir, { recursive: true });
    }
    fs.writeFileSync(
      path.join(catDir, '_category_.json'),
      JSON.stringify({ label: meta.label, position: meta.position, description: meta.description }, null, 2)
    );
  }

  // Fetch workflows
  const workflows = await fetchWorkflows();
  console.log(`📦 ${workflows.length}개 워크플로우 로드 완료`);
  console.log('');

  let created = 0;
  let updated = 0;
  let skipped = 0;

  for (const wf of workflows) {
    const category = WORKFLOW_CATEGORIES[wf.id];
    if (!category) {
      skipped++;
      continue;
    }

    const fileName = sanitizeName(wf.name) + '.md';
    const filePath = path.join(DOCS_DIR, category, fileName);

    if (fs.existsSync(filePath)) {
      const existing = fs.readFileSync(filePath, 'utf-8');
      const updatedContent = updateExistingDoc(existing, wf);
      fs.writeFileSync(filePath, updatedContent);
      console.log(`  ✏️  업데이트: ${category}/${fileName}`);
      updated++;
    } else {
      const content = generateFullDoc(wf);
      fs.writeFileSync(filePath, content);
      console.log(`  ✨ 생성: ${category}/${fileName}`);
      created++;
    }
  }

  console.log('');
  console.log(`✅ 완료: ${created}개 생성, ${updated}개 업데이트, ${skipped}개 스킵`);
}

main().catch((err) => {
  console.error('❌ 오류:', err.message);
  process.exit(1);
});
