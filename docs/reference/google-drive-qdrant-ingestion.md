---
sidebar_label: "Google Drive → Qdrant Ingestion"
title: "Google Drive → Qdrant Ingestion"
description: ""
n8n_id: "0oCBBU47RSL9AYSF"
n8n_active: false
---

# Google Drive → Qdrant Ingestion

<!-- AUTO-GENERATED START -->

> **ID**: `0oCBBU47RSL9AYSF` | **노드**: 6개 | **상태**: 비활성

## 트리거

| 트리거 | 타입 | 설명 |
|--------|------|------|
| Google Drive Trigger | googleDriveTrigger | Google Drive 파일 변경 감지 |

## 플로우차트

```mermaid
graph LR
    Google_Drive_Trigger([Google Drive Trigger])
    Google_Drive_Trigger --> Download_File[Download File]
    Download_File --> Extract_Text[Extract Text]
    Extract_Text --> Qdrant_Insert[Qdrant Insert]
    Qdrant_Insert --> Text_Splitter[Text Splitter]
    Qdrant_Insert --> OpenAI_Embeddings[OpenAI Embeddings]
```

## 노드 구성

| # | 노드 | 타입 | 상태 |
|---|------|------|------|
| 1 | Google Drive Trigger | googleDriveTrigger | 활성 |
| 2 | Download File | googleDrive | 활성 |
| 3 | Extract Text | extractFromFile | 활성 |
| 4 | Qdrant Insert | vectorStoreQdrant | 활성 |
| 5 | Text Splitter | textSplitter | 활성 |
| 6 | OpenAI Embeddings | embeddingsOpenAi | 활성 |

## 메타 정보

| 항목 | 값 |
|------|-----|
| 워크플로우 ID | 0oCBBU47RSL9AYSF |
| 활성 상태 | 비활성 |
| 노드 수 | 6 |
| 트리거 타입 | googleDriveTrigger |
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
