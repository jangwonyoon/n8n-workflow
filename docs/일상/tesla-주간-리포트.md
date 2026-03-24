---
sidebar_label: "Tesla 주간 리포트 with Google Sheet"
title: "Tesla 주간 리포트 with Google Sheet"
description: ""
n8n_id: "je14YVGVJVJ1PBiF"
n8n_active: true
---

# Tesla 주간 리포트 with Google Sheet

<!-- AUTO-GENERATED START -->

> **ID**: `je14YVGVJVJ1PBiF` | **노드**: 7개 | **상태**: 활성

## 트리거

| 트리거 | 타입 | 설명 |
|--------|------|------|
| 매주 월요일 06:00 | scheduleTrigger | 매주 월요일 오전 6시 실행 |

## 플로우차트

```mermaid
graph LR
    매주_월요일([매주 월요일 06:00])
    매주_월요일 --> 지난주_날짜_계산[/지난주 날짜 계산/]
    지난주_날짜_계산 --> 주행_데이터_조회[주행 데이터 조회]
    지난주_날짜_계산 --> 충전_데이터_조회[충전 데이터 조회]
    주행_데이터_조회 --> 데이터_집계[/데이터 집계/]
    충전_데이터_조회 --> 데이터_집계
    데이터_집계 --> Google_Sheets_저장[Google Sheets 저장]
    데이터_집계 --> Telegram_요약_전송[Telegram 요약 전송]
```

## 노드 구성

| # | 노드 | 타입 | 상태 |
|---|------|------|------|
| 1 | 매주 월요일 06:00 | scheduleTrigger | 활성 |
| 2 | 지난주 날짜 계산 | code | 활성 |
| 3 | 주행 데이터 조회 | httpRequest | 활성 |
| 4 | 충전 데이터 조회 | httpRequest | 활성 |
| 5 | 데이터 집계 | code | 활성 |
| 6 | Google Sheets 저장 | googleSheets | 활성 |
| 7 | Telegram 요약 전송 | telegram | 활성 |

## 메타 정보

| 항목 | 값 |
|------|-----|
| 워크플로우 ID | je14YVGVJVJ1PBiF |
| 활성 상태 | 활성 |
| 노드 수 | 7 |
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
