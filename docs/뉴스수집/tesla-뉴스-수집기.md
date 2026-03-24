---
sidebar_label: "Tesla 뉴스 수집기 (매일 7AM)"
title: "Tesla 뉴스 수집기 (매일 7AM)"
description: ""
n8n_id: "uS0xjlFyK8zY0TsH"
n8n_active: true
---

# Tesla 뉴스 수집기 (매일 7AM)

<!-- AUTO-GENERATED START -->

> **ID**: `uS0xjlFyK8zY0TsH` | **노드**: 14개 | **상태**: 활성

## 트리거

| 트리거 | 타입 | 설명 |
|--------|------|------|
| 매일 7AM | scheduleTrigger | 매일 오전 7시 실행 |

## 플로우차트

```mermaid
graph LR
    매일_7AM([매일 7AM])
    매일_7AM --> Electrek_RSS[Electrek RSS]
    매일_7AM --> Reddit_RSS[Reddit RSS]
    매일_7AM --> Google_News_RSS[Google News RSS]
    Electrek_RSS --> 피드_합치기[피드 합치기]
    Reddit_RSS --> 피드_합치기
    피드_합치기 --> 피드_합치기2[피드 합치기2]
    Google_News_RSS --> 피드_합치기2
    피드_합치기2 --> 필터링_점수화[/필터링_점수화/]
    필터링_점수화 --> 번역_준비[/번역 준비/]
    번역_준비 --> 한국어_번역[한국어 번역]
    한국어_번역 --> OpenAI_번역_모델[OpenAI 번역 모델]
    한국어_번역 --> 번역_분리[/번역 분리/]
    번역_분리 --> Notion_DB_저장[Notion DB 저장]
    Notion_DB_저장 --> 알림_메시지_생성[/알림 메시지 생성/]
    알림_메시지_생성 --> 자비스_텔레그램[자비스 텔레그램]
```

## 노드 구성

| # | 노드 | 타입 | 상태 |
|---|------|------|------|
| 1 | 매일 7AM | scheduleTrigger | 활성 |
| 2 | Electrek RSS | rssFeedRead | 활성 |
| 3 | Reddit RSS | rssFeedRead | 활성 |
| 4 | Google News RSS | rssFeedRead | 활성 |
| 5 | 피드 합치기 | merge | 활성 |
| 6 | 피드 합치기2 | merge | 활성 |
| 7 | 필터링_점수화 | code | 활성 |
| 8 | 번역 준비 | code | 활성 |
| 9 | 한국어 번역 | chainLlm | 활성 |
| 10 | OpenAI 번역 모델 | lmChatOpenAi | 활성 |
| 11 | 번역 분리 | code | 활성 |
| 12 | Notion DB 저장 | httpRequest | 활성 |
| 13 | 알림 메시지 생성 | code | 활성 |
| 14 | 자비스 텔레그램 | telegram | 활성 |

## 메타 정보

| 항목 | 값 |
|------|-----|
| 워크플로우 ID | uS0xjlFyK8zY0TsH |
| 활성 상태 | 활성 |
| 노드 수 | 14 |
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
