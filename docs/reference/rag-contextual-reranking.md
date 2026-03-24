---
sidebar_label: "RAG with Contextual Reranking"
title: "RAG with Contextual Reranking"
description: ""
n8n_id: "W2GpFSXybFRmjnls"
n8n_active: false
---

# RAG with Contextual Reranking

<!-- AUTO-GENERATED START -->

> **ID**: `W2GpFSXybFRmjnls` | **노드**: 6개 | **상태**: 비활성

## 트리거

| 트리거 | 타입 | 설명 |
|--------|------|------|
| Chat Trigger | chatTrigger | 채팅 입력 수신 |

## 플로우차트

```mermaid
graph LR
    Chat_Trigger([Chat Trigger])
    Chat_Trigger --> Vector_Search[Vector Search - Qdrant]
    Vector_Search --> OpenAI_Embeddings[OpenAI Embeddings]
    Vector_Search --> Rerank_Code[/Rerank Code/]
    Rerank_Code --> Answer_LLM[Answer LLM]
    Answer_LLM --> Answer_LLM_Model[Answer LLM Model - OpenAI]
```

## 노드 구성

| # | 노드 | 타입 | 상태 |
|---|------|------|------|
| 1 | Chat Trigger | chatTrigger | 활성 |
| 2 | Vector Search (Qdrant) | vectorStoreQdrant | 활성 |
| 3 | OpenAI Embeddings | embeddingsOpenAi | 활성 |
| 4 | Rerank Code | code | 활성 |
| 5 | Answer LLM | chainLlm | 활성 |
| 6 | Answer LLM Model (OpenAI) | lmChatOpenAi | 활성 |

## 메타 정보

| 항목 | 값 |
|------|-----|
| 워크플로우 ID | W2GpFSXybFRmjnls |
| 활성 상태 | 비활성 |
| 노드 수 | 6 |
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
