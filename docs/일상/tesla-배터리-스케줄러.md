---
sidebar_label: "Tesla 배터리 스케줄러"
title: "Tesla 배터리 스케줄러"
description: ""
n8n_id: "XLZmQ49DqNLUdvWi"
n8n_active: true
---

# Tesla 배터리 스케줄러

<!-- AUTO-GENERATED START -->

> **ID**: `XLZmQ49DqNLUdvWi` | **노드**: 5개 | **상태**: 활성

## 트리거

| 트리거 | 타입 | 설명 |
|--------|------|------|
| Schedule Trigger | scheduleTrigger | 스케줄 기반 실행 |

## 플로우차트

```mermaid
graph LR
    Schedule_Trigger([Schedule Trigger])
    Schedule_Trigger --> Tessie_배터리_조회[Tessie 배터리 조회]
    Tessie_배터리_조회 --> 배터리_체크[/배터리 체크/]
    배터리_체크 --> 알림_보낼까{알림 보낼까?}
    알림_보낼까 -->|예| 배터리_알림[배터리 알림]
```

## 노드 구성

| # | 노드 | 타입 | 상태 |
|---|------|------|------|
| 1 | Schedule Trigger | scheduleTrigger | 활성 |
| 2 | Tessie 배터리 조회 | httpRequest | 활성 |
| 3 | 배터리 체크 | code | 활성 |
| 4 | 알림 보낼까? | if | 활성 |
| 5 | 배터리 알림 | telegram | 활성 |

## 메타 정보

| 항목 | 값 |
|------|-----|
| 워크플로우 ID | XLZmQ49DqNLUdvWi |
| 활성 상태 | 활성 |
| 노드 수 | 5 |
| 트리거 타입 | scheduleTrigger |

<!-- AUTO-GENERATED END -->

## 상세 설명

_워크플로우의 목적, 비즈니스 로직, 주요 흐름을 여기에 작성하세요._

## 트러블슈팅

_알려진 이슈, 해결 방법, 주의 사항을 여기에 작성하세요._

## 변경 이력

| 날짜 | 변경 내용 | 작성자 |
|------|-----------|--------|
| 2026-03-24 | 초기 문서 생성 | - |
