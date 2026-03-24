---
sidebar_label: "Tesla 커맨드 with 주행거리"
title: "Tesla 커맨드 with 주행거리"
description: ""
n8n_id: "GerVfS0quMfuxB37"
n8n_active: true
---

# Tesla 커맨드 with 주행거리

<!-- AUTO-GENERATED START -->

> **ID**: `GerVfS0quMfuxB37` | **노드**: 32개 | **상태**: 활성

## 트리거

| 트리거 | 타입 | 설명 |
|--------|------|------|
| Telegram Trigger | telegramTrigger | 텔레그램 메시지 수신 |

## 플로우차트

```mermaid
graph LR
    Telegram_Trigger([Telegram Trigger])
    Telegram_Trigger --> 커맨드_파싱[/커맨드 파싱/]
    커맨드_파싱 --> 커맨드_분기{커맨드 분기}

    subgraph 상태
        커맨드_분기 -->|상태| Tessie_차량_상태[Tessie 차량 상태]
        Tessie_차량_상태 --> 상태_메시지[/상태 메시지/]
        상태_메시지 --> 상태_전송[상태 전송]
    end

    subgraph 히팅
        커맨드_분기 -->|히팅| 히팅_분기{히팅 분기}
        히팅_분기 -->|ON| 히팅_ON[히팅 ON]
        히팅_분기 -->|OFF| 히팅_OFF[히팅 OFF]
        히팅_ON --> 히팅_응답[히팅 응답]
        히팅_OFF --> 히팅_응답
    end

    subgraph 잠금
        커맨드_분기 -->|잠금| Tessie_잠금[Tessie 잠금]
        Tessie_잠금 --> 잠금_응답[잠금 응답]
    end

    subgraph 리포트
        커맨드_분기 -->|리포트| 날짜_계산[/날짜 계산/]
        날짜_계산 --> Tessie_주행_데이터[Tessie 주행 데이터]
        Tessie_주행_데이터 --> 충전_데이터[충전 데이터]
        충전_데이터 --> 리포트_집계[/리포트 집계/]
        리포트_집계 --> 리포트_전송[리포트 전송]
    end

    subgraph 충전
        커맨드_분기 -->|충전| Tessie_충전[Tessie 충전]
        Tessie_충전 --> 충전_응답[충전 응답]
    end

    subgraph 배터리
        커맨드_분기 -->|배터리| 배터리_날짜계산[/배터리_날짜계산/]
        배터리_날짜계산 --> 배터리_주행조회[배터리_주행조회]
        배터리_주행조회 --> 배터리_파싱[/배터리_파싱/]
        배터리_파싱 --> 배터리_주행확인{배터리_주행확인}
        배터리_주행확인 --> 배터리_충전조회[배터리_충전조회]
        배터리_충전조회 --> 배터리_충전확인{배터리_충전확인}
        배터리_충전확인 --> 배터리_현재조회[배터리_현재조회]
        배터리_현재조회 --> 배터리_손실계산[/배터리_손실계산/]
        배터리_손실계산 --> 배터리_응답[배터리_응답]
    end

    subgraph 도움말
        커맨드_분기 -->|도움말| 도움말_응답[도움말]
    end
```

## 노드 구성

| # | 노드 | 타입 | 상태 |
|---|------|------|------|
| 1 | Telegram Trigger | telegramTrigger | 활성 |
| 2 | 커맨드 파싱 | code | 활성 |
| 3 | 커맨드 분기 | switch | 활성 |
| 4 | Tessie 차량 상태 | httpRequest | 활성 |
| 5 | 상태 메시지 | code | 활성 |
| 6 | 상태 전송 | telegram | 활성 |
| 7 | 히팅 분기 | if | 활성 |
| 8 | 히팅 ON | httpRequest | 활성 |
| 9 | 히팅 OFF | httpRequest | 활성 |
| 10 | 히팅 응답 | telegram | 활성 |
| 11 | Tessie 잠금 | httpRequest | 활성 |
| 12 | 잠금 응답 | telegram | 활성 |
| 13 | 날짜 계산 | code | 활성 |
| 14 | Tessie 주행 데이터 | httpRequest | 활성 |
| 15 | 충전 데이터 | httpRequest | 활성 |
| 16 | 리포트 집계 | code | 활성 |
| 17 | 리포트 전송 | telegram | 활성 |
| 18 | Tessie 충전 | httpRequest | 활성 |
| 19 | 충전 응답 | telegram | 활성 |
| 20 | 배터리_날짜계산 | code | 활성 |
| 21 | 배터리_주행조회 | httpRequest | 활성 |
| 22 | 배터리_파싱 | code | 활성 |
| 23 | 배터리_주행확인 | if | 활성 |
| 24 | 배터리_충전조회 | httpRequest | 활성 |
| 25 | 배터리_충전확인 | if | 활성 |
| 26 | 배터리_현재조회 | httpRequest | 활성 |
| 27 | 배터리_손실계산 | code | 활성 |
| 28 | 배터리_응답 | telegram | 활성 |
| 29 | 도움말 | telegram | 활성 |

## 메타 정보

| 항목 | 값 |
|------|-----|
| 워크플로우 ID | GerVfS0quMfuxB37 |
| 활성 상태 | 활성 |
| 노드 수 | 32 |
| 트리거 타입 | telegramTrigger |
| 분기 수 | 7 (상태, 히팅, 잠금, 리포트, 충전, 배터리, 도움말) |

<!-- AUTO-GENERATED END -->

## 상세 설명

_워크플로우의 목적, 비즈니스 로직, 주요 흐름을 여기에 작성하세요._

## 트러블슈팅

_알려진 이슈, 해결 방법, 주의 사항을 여기에 작성하세요._

## 변경 이력

| 날짜 | 변경 내용 | 작성자 |
|------|-----------|--------|
| 2026-03-24 | 초기 문서 생성 | - |
