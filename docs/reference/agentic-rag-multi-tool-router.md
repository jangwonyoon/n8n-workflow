---
sidebar_label: "Agentic RAG - Multi-Tool Router"
title: "Agentic RAG — Multi-Tool Router (Fixed)"
description: ""
n8n_id: "862RK56J4Aa5l4lb"
n8n_active: false
---

# Agentic RAG — Multi-Tool Router (Fixed)

<!-- AUTO-GENERATED START -->

> **ID**: `862RK56J4Aa5l4lb` | **노드**: 10개 | **상태**: 비활성

## 트리거

| 트리거 | 타입 | 설명 |
|--------|------|------|
| Chat Trigger | chatTrigger | 채팅 입력 수신 |

## 플로우차트

```mermaid
graph LR
    Chat_Trigger([Chat Trigger])
    Chat_Trigger --> Router_Agent[Router Agent]
    Router_Agent --> OpenAI_LLM[OpenAI LLM]
    Router_Agent --> Memory[Memory]
    Router_Agent --> Retrieval_Tool[Retrieval Tool]
    Retrieval_Tool --> Vector_Store[Vector Store - Qdrant]
    Vector_Store --> OpenAI_Embeddings[OpenAI Embeddings]
```

## 노드 구성

| # | 노드 | 타입 | 상태 |
|---|------|------|------|
| 1 | Chat Trigger | chatTrigger | 활성 |
| 2 | Router Agent | agent | 활성 |
| 3 | OpenAI LLM | lmChatOpenAi | 활성 |
| 4 | Memory | ai_memory | 활성 |
| 5 | Retrieval Tool | ai_tool | 활성 |
| 6 | Vector Store (Qdrant) | vectorStoreQdrant | 활성 |
| 7 | OpenAI Embeddings | embeddingsOpenAi | 활성 |
| 8 | Full Doc Tool | ai_tool | 비활성 |
| 9 | Structured Query Tool | ai_tool | 비활성 |

## 메타 정보

| 항목 | 값 |
|------|-----|
| 워크플로우 ID | 862RK56J4Aa5l4lb |
| 활성 상태 | 비활성 |
| 노드 수 | 10 |
| 트리거 타입 | chatTrigger |
| AI 모델 | OpenAI |
| 벡터 DB | Qdrant |

<!-- AUTO-GENERATED END -->

## 상세 설명

_워크플로우의 목적, 비즈니스 로직, 주요 흐름을 여기에 작성하세요._

## 트러블슈팅

_알려진 이슈, 해결 방법, 주의 사항을 여기에 작성하세요._

## 변경 이력

| 날짜 | 변경 내용 | 작성자 |
|------|-----------|--------|
| 2026-03-24 | 초기 문서 생성 | - |
