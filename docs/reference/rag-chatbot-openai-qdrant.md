---
sidebar_label: "RAG Chatbot (OpenAI + Qdrant)"
title: "RAG Chatbot (OpenAI + Qdrant)"
description: ""
n8n_id: "EcrrpmJEDC4wMYNq"
n8n_active: false
---

# RAG Chatbot (OpenAI + Qdrant)

<!-- AUTO-GENERATED START -->

> **ID**: `EcrrpmJEDC4wMYNq` | **노드**: 8개 | **상태**: 비활성

## 트리거

| 트리거 | 타입 | 설명 |
|--------|------|------|
| Chat Trigger | chatTrigger | 채팅 입력 수신 |

## 플로우차트

```mermaid
graph LR
    Chat_Trigger([Chat Trigger])
    Chat_Trigger --> AI_Agent[AI Agent]
    AI_Agent --> OpenAI_Chat_Model[OpenAI Chat Model]
    AI_Agent --> Window_Buffer_Memory[Window Buffer Memory]
    AI_Agent --> Qdrant_Vector_Store_Tool[Qdrant Vector Store Tool]
    Qdrant_Vector_Store_Tool --> Qdrant_Vector_Store[Qdrant Vector Store]
    Qdrant_Vector_Store --> OpenAI_Embeddings[OpenAI Embeddings]
```

## 노드 구성

| # | 노드 | 타입 | 상태 |
|---|------|------|------|
| 1 | Chat Trigger | chatTrigger | 활성 |
| 2 | AI Agent | agent | 활성 |
| 3 | OpenAI Chat Model | lmChatOpenAi | 활성 |
| 4 | Window Buffer Memory | ai_memory | 활성 |
| 5 | Qdrant Vector Store Tool | ai_tool | 활성 |
| 6 | Qdrant Vector Store | vectorStoreQdrant | 활성 |
| 7 | OpenAI Embeddings | embeddingsOpenAi | 활성 |

## 메타 정보

| 항목 | 값 |
|------|-----|
| 워크플로우 ID | EcrrpmJEDC4wMYNq |
| 활성 상태 | 비활성 |
| 노드 수 | 8 |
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
