---
sidebar_label: 네이버 스펙업 카페 멘토링 AI Agent
title: 네이버 스펙업 카페 멘토링 AI Agent with Telegram
description: 네이버 스펙업 카페 게시글을 크롤링하여 AI Agent가 멘토링 답변을 자동 생성하고 노션에 저장하는 워크플로우
n8n_id: BUOwS2MWaNqMQiD8
n8n_active: true
---

# 네이버 스펙업 카페 멘토링 AI Agent with Telegram

<!-- AUTO-GENERATED START -->

> **Workflow ID:** `BUOwS2MWaNqMQiD8`
> **노드 수:** 45 (stickyNote 제외)
> **활성 상태:** Active

## 트리거

| 트리거 | 타입 | 설명 |
|--------|------|------|
| R_매일 오전 8시, 매일 오후 8시 | Schedule Trigger | 하루 2회 스케줄 실행 |

## 플로우차트

```mermaid
graph LR
    subgraph 크롤링
        R_트리거([R_매일 오전/오후 8시]) --> R_게시판목록[/R_게시판 목록 정의/]
        R_게시판목록 --> R_게시글크롤링[R_게시글 목록 크롤링]
        R_게시글크롤링 -->|success| R_게시글파싱[/R_게시글 파싱 & 2주 필터/]
        R_게시글파싱 --> R_본문조회[R_게시글 본문 조회]
        R_본문조회 -->|success| R_본문추출[/R_본문 추출 & 중복 댓글 체크/]
        R_본문추출 --> R_Limit[Limit]
    end

    subgraph AI_답변생성
        R_Limit --> R_멘토AI[R_멘토 AI Agent]
        R_멘토AI --> R_Primary매핑[/R_Primary 결과 매핑/]
        R_Primary매핑 --> R_답변존재{R_답변 존재?}
        R_답변존재 -->|true| R_최종답변선택[/R_최종 답변 선택/]
        R_답변존재 -->|false| R_Fallback[R_멘토 AI Agent Fallback]
        R_Fallback --> R_Fallback매핑[/R_Fallback 결과 매핑/]
        R_Fallback매핑 --> R_최종답변선택
    end

    subgraph 포맷_교정
        R_최종답변선택 --> R_포맷가드레일[/R_포맷 가드레일/]
        R_포맷가드레일 --> R_포맷수정{R_포맷 수정 필요?}
        R_포맷수정 -->|true| R_포맷교정[R_포맷 교정 OpenAI]
        R_포맷교정 --> R_교정적용[/R_교정 적용/]
        R_교정적용 --> R_최종머지[/R_최종 머지/]
        R_포맷수정 -->|false| R_교정불필요[/R_교정 불필요 처리/]
        R_교정불필요 --> R_최종머지
    end

    subgraph 노션_저장
        R_최종머지 --> R_노션중복조회[R_노션 중복 조회]
        R_노션중복조회 --> R_중복판단[/R_중복 판단/]
        R_중복판단 --> R_중복분기{R_중복 분기}
        R_중복분기 -->|신규| R_노션저장구성[/R_노션 저장 데이터 구성/]
        R_노션저장구성 --> R_노션저장[R_노션 DB에 저장]
        R_노션저장 --> R_노션파싱[/R_노션저장 결과 파싱/]
        R_노션파싱 --> R_요약메시지[/R_요약 메시지 구성/]
        R_요약메시지 --> R_완료알림[R_노션저장 완료 알림]
        R_중복분기 -->|중복| R_중복알림[/R_중복 알림 메시지/]
        R_중복알림 --> R_완료알림
    end

    subgraph 에러_처리
        R_게시글크롤링 -->|error| R_에러확인[/R_에러 타입 확인/]
        R_본문조회 -->|error| R_에러확인
        R_에러확인 --> R_401{R_401 에러?}
        R_401 -->|true| R_쿠키만료알림[R_쿠키만료 알림]
        R_401 -->|false| R_기타에러알림[R_기타에러 알림]
    end
```

## 노드 구성

| 순서 | 노드명 | 타입 | 설명 |
|------|--------|------|------|
| 1 | R_매일 오전 8시, 매일 오후 8시 | Schedule Trigger | 하루 2회 스케줄 트리거 |
| 2 | R_게시판 목록 정의 | Code | 크롤링 대상 게시판 정의 |
| 3 | R_게시글 목록 크롤링 | HTTP Request | 카페 게시글 목록 크롤링 |
| 4 | R_게시글 파싱 & 2주 필터 | Code | 게시글 파싱 및 2주 내 필터링 |
| 5 | R_게시글 본문 조회 | HTTP Request | 게시글 본문 상세 조회 |
| 6 | R_본문 추출 & 중복 댓글 체크 | Code | 본문 추출 및 기존 댓글 중복 확인 |
| 7 | Limit | Limit | 처리 건수 제한 |
| 8 | R_멘토 AI Agent | Agent | GPT-4.1 mini 기반 멘토 AI (classify_question, check_expertise, format_answer 도구 포함) |
| 9 | R_Primary 결과 매핑 | Code | Primary Agent 결과 매핑 |
| 10 | R_Primary 답변 존재? | If | 답변 존재 여부 분기 |
| 11 | R_멘토 AI Agent Fallback | Agent | Fallback Agent (OpenAI) |
| 12 | R_Fallback 결과 매핑 | Code | Fallback 결과 매핑 |
| 13 | R_최종 답변 선택 | Code | Primary/Fallback 답변 선택 |
| 14 | R_포맷 가드레일 | Code | 답변 포맷 검증 |
| 15 | R_포맷 수정 필요? | If | 포맷 교정 필요 여부 분기 |
| 16 | R_포맷 교정 OpenAI | Agent | 포맷 교정 Agent |
| 17 | R_교정 적용 | Code | 교정 결과 적용 |
| 18 | R_교정 불필요 처리 | Code | 교정 불필요 시 패스스루 |
| 19 | R_최종 머지 | Code | 최종 결과 병합 |
| 20 | R_노션 중복 조회 | HTTP Request | 노션 DB 중복 조회 |
| 21 | R_중복 판단 | Code | 중복 여부 판단 |
| 22 | R_중복 분기 | If | 중복/신규 분기 |
| 23 | R_노션 저장 데이터 구성 | Code | 노션 저장 데이터 포맷팅 |
| 24 | R_노션 DB에 저장 | HTTP Request | 노션 DB 저장 |
| 25 | R_노션저장 결과 파싱 | Code | 저장 결과 파싱 |
| 26 | R_요약 메시지 구성 | Code | 텔레그램 요약 메시지 구성 |
| 27 | R_노션저장 완료 알림 | Telegram | 완료 알림 전송 |
| 28 | R_중복 알림 메시지 | Code | 중복 알림 메시지 구성 |
| 29 | R_에러 타입 확인 | Code | 에러 타입 분류 |
| 30 | R_401 에러? | If | 401 에러 분기 |
| 31 | R_쿠키만료 알림 | Telegram | 쿠키 만료 알림 |
| 32 | R_기타에러 알림 | Telegram | 기타 에러 알림 |

## 메타 정보

| 항목 | 값 |
|------|-----|
| 생성일 | - |
| 최종 수정일 | - |
| 태그 | 스펙업, AI Agent, GPT-4.1, 멘토링, 네이버 카페, 크롤링 |

<!-- AUTO-GENERATED END -->

## 상세 설명

> 이 섹션은 수동으로 작성하는 영역입니다. 워크플로우의 비즈니스 로직, 주의사항 등을 기술하세요.

## 트러블슈팅

> 자주 발생하는 문제와 해결 방법을 기록하세요.

## 변경 이력

| 날짜 | 변경 내용 | 비고 |
|------|-----------|------|
| - | 최초 문서 생성 | - |
