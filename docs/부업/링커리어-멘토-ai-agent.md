---
sidebar_label: 링커리어 멘토 AI Agent
title: 링커리어 멘토 AI Agent with Telegram
description: 링커리어 플랫폼 게시글을 크롤링하여 AI Agent가 멘토링 답변을 자동 생성하고 노션에 저장하는 워크플로우
n8n_id: YLqb4h6rRYUgO7tU
n8n_active: false
---

# 링커리어 멘토 AI Agent with Telegram

<!-- AUTO-GENERATED START -->

> **Workflow ID:** `YLqb4h6rRYUgO7tU`
> **노드 수:** 44 (stickyNote 제외)
> **활성 상태:** Inactive

## 트리거

| 트리거 | 타입 | 설명 |
|--------|------|------|
| L_매일 오전 8시, 오후 8시 | Schedule Trigger | 하루 2회 스케줄 실행 |

## 플로우차트

```mermaid
graph LR
    subgraph 크롤링
        L_트리거([L_매일 오전/오후 8시]) --> L_게시판목록[/L_게시판 목록 정의/]
        L_게시판목록 --> L_게시글크롤링[L_게시글 목록 크롤링]
        L_게시글크롤링 -->|success| L_게시글파싱[/L_게시글 파싱 & 2주 필터/]
        L_게시글파싱 --> L_본문조회[L_게시글 본문 조회]
        L_본문조회 -->|success| L_본문추출[/L_본문 추출 & 중복 댓글 체크/]
        L_본문추출 --> L_Limit[Limit]
    end

    subgraph AI_답변생성
        L_Limit --> L_멘토AI[L_멘토 AI Agent]
        L_멘토AI --> L_Primary매핑[/L_Primary 결과 매핑/]
        L_Primary매핑 --> L_답변존재{L_답변 존재?}
        L_답변존재 -->|true| L_최종답변선택[/L_최종 답변 선택/]
        L_답변존재 -->|false| L_Fallback[L_멘토 AI Agent Fallback]
        L_Fallback --> L_Fallback매핑[/L_Fallback 결과 매핑/]
        L_Fallback매핑 --> L_최종답변선택
    end

    subgraph 가드레일_교정
        L_최종답변선택 --> L_가드레일[/L_링커리어 전용 가드레일/]
        L_가드레일 --> L_포맷수정{L_포맷 수정 필요?}
        L_포맷수정 -->|true| L_포맷교정[L_포맷 교정 OpenAI]
        L_포맷교정 --> L_교정적용[/L_교정 적용/]
        L_교정적용 --> L_최종머지[/L_최종 머지/]
        L_포맷수정 -->|false| L_교정불필요[/L_교정 불필요 처리/]
        L_교정불필요 --> L_최종머지
    end

    subgraph 노션_저장
        L_최종머지 --> L_노션중복조회[L_노션 중복 조회]
        L_노션중복조회 --> L_중복판단[/L_중복 판단/]
        L_중복판단 --> L_중복분기{L_중복 분기}
        L_중복분기 -->|신규| L_노션저장구성[/L_노션 저장 데이터 구성/]
        L_노션저장구성 --> L_노션저장[L_노션 DB에 저장]
        L_노션저장 --> L_노션파싱[/L_노션저장 결과 파싱/]
        L_노션파싱 --> L_요약메시지[/L_요약 메시지 구성/]
        L_요약메시지 --> L_완료알림[L_노션저장 완료 알림]
        L_중복분기 -->|중복| L_중복알림[/L_중복 알림 메시지/]
        L_중복알림 --> L_완료알림
    end

    subgraph 에러_처리
        L_게시글크롤링 -->|error| L_에러확인[/L_에러 타입 확인/]
        L_본문조회 -->|error| L_에러확인
        L_에러확인 --> L_401{L_401 에러?}
        L_401 -->|true| L_쿠키만료알림[L_쿠키만료 알림]
        L_401 -->|false| L_기타에러알림[L_기타에러 알림]
    end
```

## 노드 구성

| 순서 | 노드명 | 타입 | 설명 |
|------|--------|------|------|
| 1 | L_매일 오전 8시, 오후 8시 | Schedule Trigger | 하루 2회 스케줄 트리거 |
| 2 | L_게시판 목록 정의 | Code | 크롤링 대상 게시판 정의 |
| 3 | L_게시글 목록 크롤링 | HTTP Request | 게시글 목록 크롤링 |
| 4 | L_게시글 파싱 & 2주 필터 | Code | 게시글 파싱 및 2주 내 필터링 |
| 5 | L_게시글 본문 조회 | HTTP Request | 게시글 본문 상세 조회 |
| 6 | L_본문 추출 & 중복 댓글 체크 | Code | 본문 추출 및 기존 댓글 중복 확인 |
| 7 | Limit | Limit | 처리 건수 제한 |
| 8 | L_멘토 AI Agent | Agent | 멘토 AI (tool_match_experience, Google Search SerpAPI 도구 포함) |
| 9 | L_Primary 결과 매핑 | Code | Primary Agent 결과 매핑 |
| 10 | L_답변 존재? | If | 답변 존재 여부 분기 |
| 11 | L_멘토 AI Agent Fallback | Agent | Fallback Agent (OpenAI) |
| 12 | L_Fallback 결과 매핑 | Code | Fallback 결과 매핑 |
| 13 | L_최종 답변 선택 | Code | Primary/Fallback 답변 선택 |
| 14 | L_링커리어 전용 가드레일 | Code | 링커리어 맞춤 포맷 검증 |
| 15 | L_포맷 수정 필요? | If | 포맷 교정 필요 여부 분기 |
| 16 | L_포맷 교정 OpenAI | Agent | 포맷 교정 Agent |
| 17 | L_교정 적용 | Code | 교정 결과 적용 |
| 18 | L_교정 불필요 처리 | Code | 교정 불필요 시 패스스루 |
| 19 | L_최종 머지 | Code | 최종 결과 병합 |
| 20 | L_노션 중복 조회 | HTTP Request | 노션 DB 중복 조회 |
| 21 | L_중복 판단 | Code | 중복 여부 판단 |
| 22 | L_중복 분기 | If | 중복/신규 분기 |
| 23 | L_노션 저장 데이터 구성 | Code | 노션 저장 데이터 포맷팅 |
| 24 | L_노션 DB에 저장 | HTTP Request | 노션 DB 저장 |
| 25 | L_노션저장 결과 파싱 | Code | 저장 결과 파싱 |
| 26 | L_요약 메시지 구성 | Code | 텔레그램 요약 메시지 구성 |
| 27 | L_노션저장 완료 알림 | Telegram | 완료 알림 전송 |
| 28 | L_중복 알림 메시지 | Code | 중복 알림 메시지 구성 |
| 29 | L_에러 타입 확인 | Code | 에러 타입 분류 |
| 30 | L_401 에러? | If | 401 에러 분기 |
| 31 | L_쿠키만료 알림 | Telegram | 쿠키 만료 알림 |
| 32 | L_기타에러 알림 | Telegram | 기타 에러 알림 |

## 메타 정보

| 항목 | 값 |
|------|-----|
| 생성일 | - |
| 최종 수정일 | - |
| 태그 | 링커리어, AI Agent, 멘토링, 크롤링, Google Search |

<!-- AUTO-GENERATED END -->

## 상세 설명

> 이 섹션은 수동으로 작성하는 영역입니다. 워크플로우의 비즈니스 로직, 주의사항 등을 기술하세요.

## 트러블슈팅

> 자주 발생하는 문제와 해결 방법을 기록하세요.

## 변경 이력

| 날짜 | 변경 내용 | 비고 |
|------|-----------|------|
| - | 최초 문서 생성 | - |
