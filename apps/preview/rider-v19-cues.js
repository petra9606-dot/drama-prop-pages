// Generated from native RiderCueData.ts.
const RIDER_CUES = {
  "takeStartSeconds": 600,
  "presets": [
    {
      "seconds": 300,
      "label": "5분"
    },
    {
      "seconds": 240,
      "label": "4분"
    },
    {
      "seconds": 180,
      "label": "3분"
    },
    {
      "seconds": 120,
      "label": "2분"
    },
    {
      "seconds": 60,
      "label": "1분"
    },
    {
      "seconds": 30,
      "label": "30초"
    },
    {
      "seconds": 10,
      "label": "10초"
    }
  ],
  "areas": {
    "bonus": {
      "left": 0,
      "top": 72,
      "width": 42,
      "height": 125
    },
    "standard": {
      "left": 0,
      "bottom": 92,
      "width": 62,
      "height": 70
    },
    "special": {
      "right": 0,
      "bottom": 92,
      "width": 62,
      "height": 70
    },
    "waiting": {
      "bottom": 0,
      "left": "36%",
      "width": 86,
      "height": 52
    }
  },
  "guide": [
    {
      "id": "logo",
      "number": "1",
      "title": "앱 로고",
      "gesture": "0.8초 길게 누르기",
      "action": "촬영 CONTROL 열기",
      "detail": "화면 맨 위 왼쪽의 달림콜 로고를 길게 누릅니다. 시간 변경, 보너스, 콜과 검은 화면 촬영을 제어할 수 있습니다."
    },
    {
      "id": "bonus",
      "number": "2",
      "title": "왼쪽 가장자리 · 상단",
      "gesture": "0.65초 길게 누르기",
      "action": "도착 보너스 화면 띄우기",
      "detail": "지도 왼쪽 위 가장자리의 빈 영역입니다. 10분 보너스 촬영을 새로 시작하고, 확인을 누르면 타이머 화면으로 넘어갑니다."
    },
    {
      "id": "standby",
      "number": "3",
      "title": "콜 대기의 운행 중 버튼",
      "gesture": "0.6초 길게 누르기",
      "action": "10:00에 멈춘 보너스 화면 열기",
      "detail": "시간을 맞춘 뒤 이동 시작을 짧게 누르면 카운트다운과 지도 이동이 시작됩니다."
    },
    {
      "id": "timeEdit",
      "number": "4",
      "title": "타이머 숫자",
      "gesture": "짧게 또는 0.6초 길게 누르기",
      "action": "분 단위로 내리거나 분·초 직접 설정",
      "detail": "짧게 누를 때마다 10:00 → 09:00 → 08:00처럼 바뀝니다. 숫자를 길게 누르면 분과 초를 각각 입력할 수 있습니다."
    },
    {
      "id": "fail",
      "number": "5",
      "title": "이동 버튼",
      "gesture": "0.6초 길게 누르기",
      "action": "도착 보너스 실패 화면 열기",
      "detail": "보너스 타이머 화면의 이동 시작이나 이동 중 버튼을 길게 누르면 바로 실패 화면으로 바뀝니다."
    },
    {
      "id": "standard",
      "number": "6",
      "title": "왼쪽 가장자리 · 하단",
      "gesture": "0.65초 길게 누르기",
      "action": "표준 배달콜 띄우기",
      "detail": "기본 2,800원 콜입니다. 상호·주소·금액은 촬영 설정을 따릅니다. 대기 상태에서 띄우면 콜을 기다리는 중 배경이 유지됩니다."
    },
    {
      "id": "special",
      "number": "7",
      "title": "오른쪽 가장자리 · 하단",
      "gesture": "0.65초 길게 누르기",
      "action": "특별 배달콜 띄우기",
      "detail": "기본 4,000원 특별 콜입니다. 별도 색상의 상단 표시와 특별 콜 화면이 나옵니다. 상호·주소·금액은 촬영 설정을 따릅니다."
    },
    {
      "id": "waiting",
      "number": "8",
      "title": "화면 맨 아래 · 중앙 빈칸",
      "gesture": "0.65초 길게 누르기",
      "action": "콜 대기 화면으로 이동",
      "detail": "보너스 타이머와 가상 이동을 멈추고 콜을 기다리는 화면으로 돌아갑니다. 다음 촬영을 준비할 때 사용합니다."
    },
    {
      "id": "blackExit",
      "number": "9",
      "title": "검은 화면 맨 아래 · 빈 공간",
      "gesture": "0.8초 길게 누르기",
      "action": "검은 화면 촬영 종료",
      "detail": "검은 화면 팝업 촬영에서만 작동합니다. 팝업이 오기 전 종료하면 남은 팝업 예약도 취소됩니다. 휴대폰 뒤로가기로도 종료할 수 있습니다."
    }
  ]
};
