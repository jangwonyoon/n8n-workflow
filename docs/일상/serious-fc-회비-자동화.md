---
sidebar_label: "Serious FC 회비 자동화"
title: "Serious FC 회비 자동화"
description: ""
n8n_id: "Sdmh0sLJ1X5h702x"
n8n_active: true
---

# Serious FC 회비 자동화

<!-- AUTO-GENERATED START -->

> **ID**: `Sdmh0sLJ1X5h702x` | **노드**: 37개 | **상태**: 활성

## 트리거

| 트리거 | 타입 | 설명 |
|--------|------|------|
| 회비 Webhook | webhook | 회비 입금 웹훅 수신 |
| 면제 Webhook | webhook | 면제 관리 웹훅 수신 |

## 플로우차트

```mermaid
graph LR
    subgraph 회비_처리
        회비_Webhook([회비 Webhook])
        회비_Webhook --> 텍스트_파싱[/텍스트 파싱/]
        텍스트_파싱 --> 면제목록_조회[면제목록 조회]
        면제목록_조회 --> 면제_적용[/면제 적용/]
        면제_적용 --> 연도_시트_읽기[연도 시트 읽기]
        연도_시트_읽기 --> 업데이트_범위_계산[/업데이트 범위 계산/]
        업데이트_범위_계산 --> 시트_업데이트[시트 업데이트]
        시트_업데이트 --> 결과_메시지_생성[/결과 메시지 생성/]
        결과_메시지_생성 --> 응답_회비[응답 회비]
        결과_메시지_생성 --> Discord_결과_전송[Discord 결과 전송]
    end

    subgraph 면제_관리
        면제_Webhook([면제 Webhook])
        면제_Webhook --> 면제_요청_파싱[/면제 요청 파싱/]
        면제_요청_파싱 --> get_exempt_체크{get_exempt 체크}

        get_exempt_체크 -->|True| 면제_목록_읽기[면제 목록 읽기]
        면제_목록_읽기 --> 면제_목록_응답[면제 목록 응답]

        get_exempt_체크 -->|False| action_분기{action 분기}
    end

    subgraph 면제_등록
        action_분기 -->|등록| 이름_개별화[이름 개별화]
        이름_개별화 --> 면제_등록_수정[면제 등록/수정]
        면제_등록_수정 --> Discord_면제_등록_알림[Discord 면제 등록 알림]
        Discord_면제_등록_알림 --> 등록_응답[응답]
    end

    subgraph 면제_삭제
        action_분기 -->|삭제| 삭제_이름_개별화[삭제 이름 개별화]
        삭제_이름_개별화 --> 면제목록_전체_읽기[면제목록 전체 읽기]
        면제목록_전체_읽기 --> 삭제할_행_번호_찾기[/삭제할 행 번호 찾기/]
        삭제할_행_번호_찾기 --> 면제_삭제[면제 삭제]
        면제_삭제 --> Discord_면제_삭제_알림[Discord 면제 삭제 알림]
        Discord_면제_삭제_알림 --> 삭제_응답[응답]
    end

    subgraph 멤버_조회
        action_분기 -->|멤버| 현재_연도_멤버_읽기[현재 연도 멤버 읽기]
        현재_연도_멤버_읽기 --> 멤버_목록_응답[멤버 목록 응답]
    end
```

## 노드 구성

| # | 노드 | 타입 | 상태 |
|---|------|------|------|
| 1 | 회비 Webhook | webhook | 활성 |
| 2 | 텍스트 파싱 | code | 활성 |
| 3 | 면제목록 조회 | googleSheets | 활성 |
| 4 | 면제 적용 | code | 활성 |
| 5 | 연도 시트 읽기 | googleSheets | 활성 |
| 6 | 업데이트 범위 계산 | code | 활성 |
| 7 | 시트 업데이트 | httpRequest | 활성 |
| 8 | 결과 메시지 생성 | code | 활성 |
| 9 | 응답 회비 | respondToWebhook | 활성 |
| 10 | Discord 결과 전송 | discord | 활성 |
| 11 | 면제 Webhook | webhook | 활성 |
| 12 | 면제 요청 파싱 | code | 활성 |
| 13 | get_exempt 체크 | if | 활성 |
| 14 | 면제 목록 읽기 | googleSheets | 활성 |
| 15 | 면제 목록 응답 | respondToWebhook | 활성 |
| 16 | action 분기 | switch | 활성 |
| 17 | 이름 개별화 | splitInBatches | 활성 |
| 18 | 면제 등록/수정 | googleSheets | 활성 |
| 19 | Discord 면제 등록 알림 | discord | 활성 |
| 20 | 등록 응답 | respondToWebhook | 활성 |
| 21 | 삭제 이름 개별화 | splitInBatches | 활성 |
| 22 | 면제목록 전체 읽기 | googleSheets | 활성 |
| 23 | 삭제할 행 번호 찾기 | code | 활성 |
| 24 | 면제 삭제 | httpRequest | 활성 |
| 25 | Discord 면제 삭제 알림 | discord | 활성 |
| 26 | 삭제 응답 | respondToWebhook | 활성 |
| 27 | 현재 연도 멤버 읽기 | googleSheets | 활성 |
| 28 | 멤버 목록 응답 | respondToWebhook | 활성 |

## 메타 정보

| 항목 | 값 |
|------|-----|
| 워크플로우 ID | Sdmh0sLJ1X5h702x |
| 활성 상태 | 활성 |
| 노드 수 | 37 |
| 트리거 타입 | webhook (2개) |
| 주요 연동 | Google Sheets, Discord |

<!-- AUTO-GENERATED END -->

## 상세 설명

_워크플로우의 목적, 비즈니스 로직, 주요 흐름을 여기에 작성하세요._

## 트러블슈팅

_알려진 이슈, 해결 방법, 주의 사항을 여기에 작성하세요._

## 변경 이력

| 날짜 | 변경 내용 | 작성자 |
|------|-----------|--------|
| 2026-03-24 | 초기 문서 생성 | - |
