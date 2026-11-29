/*
 * QUAD-01 (book-008) — videos and sample pages for the website.
 *
 * Publish a video : paste its 11-character YouTube ID into "youtube".
 * Playlist        : paste the YouTube playlist URL into "playlist".
 * Add a video     : append to "extraVideos", e.g.
 *   { "id": "Q01-W01", "youtube": "xxxxxxxxxxx", "chapter": "CH20",
 *     "title": { "ko": "제목", "en": "Title" }, "note": { "ko": "볼 것", "en": "What to watch" } }
 * Add a sample    : save the image under assets/images/books/book-008/ and append to "samples", e.g.
 *   { "src": "assets/images/books/book-008/sample-ko-01.webp", "lang": "ko", "alt": "샘플 페이지 1" }
 */
window.RK_MEDIA = window.RK_MEDIA || {};
window.RK_MEDIA["book-008"] = {
  "book": "QUAD-01",
  "playlist": "https://www.youtube.com/watch?v=4-5uGHX3k2E&list=PLHFcPlL2gYbU",
  "videos": {
    "Q01-01-00": {
      "youtube": "4-5uGHX3k2E",
      "chapter": "CH01",
      "title": {
        "ko": "QUAD-01 CH01 WALK 보행 전체 동작",
        "en": "QUAD-01 CH01 WALK: the full walking run"
      }
    },
    "Q01-02-00": {
      "youtube": "X6flRddoA40",
      "chapter": "CH02",
      "title": {
        "ko": "QUAD-01 CH02 ACTION 퍼포먼스 전체 동작",
        "en": "QUAD-01 CH02 ACTION: all the performances"
      }
    },
    "Q01-06-00": {
      "youtube": "LNMvi4Upy6s",
      "chapter": "CH06",
      "title": {
        "ko": "QUAD-01 CH06 LEG1 3자유도 관절 제어",
        "en": "QUAD-01 CH06 LEG1: three joints, one at a time"
      }
    },
    "Q01-11-00": {
      "youtube": "GdoPi8bZAd0",
      "chapter": "CH11",
      "title": {
        "ko": "QUAD-01 CH11 LEG2 역기구학 IK 제어",
        "en": "QUAD-01 CH11 LEG2: inverse kinematics (IK)"
      }
    },
    "Q01-14-00": {
      "youtube": "Q2OSfB5iTNk",
      "chapter": "CH14",
      "title": {
        "ko": "QUAD-01 CH14 LEG3 네 다리 협응 제어",
        "en": "QUAD-01 CH14 LEG3: four legs working together"
      }
    },
    "Q01-15-00": {
      "youtube": "iQcXRLqDBH4",
      "chapter": "CH15",
      "title": {
        "ko": "QUAD-01 CH15 Roll·Pitch·Yaw 몸통 자세 제어",
        "en": "QUAD-01 CH15 ROLL_PITCH_YAW: body posture"
      }
    },
    "Q01-17-00": {
      "youtube": "9OVq32vbYC0",
      "chapter": "CH17",
      "title": {
        "ko": "QUAD-01 CH17 BALANCE IMU·PID 균형 제어",
        "en": "QUAD-01 CH17 BALANCE: IMU and PID balance"
      }
    },
    "Q01-25-00": {
      "youtube": "",
      "chapter": "CH25",
      "title": {
        "ko": "QUAD-01 CH25 4족 보행 최종 미션",
        "en": "QUAD-01 CH25 Final walking mission"
      }
    }
  },
  "extraVideos": [
  {
    "id": "Q01-02-06",
    "youtube": "K5ltF_Sv6EQ",
    "chapter": "CH02",
    "title": {
      "ko": "Q01-02-06 · _ACTION 첫 실행 순서",
      "en": "Q01-02-06 · ACTION first run sequence"
    },
    "note": {
      "ko": "실습 모델 ACTION · CH02 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model ACTION · Companion clip for CH02. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-03-06",
    "youtube": "GBz-jm9Lh8I",
    "chapter": "CH03",
    "title": {
      "ko": "Q01-03-06 · WALK 여섯 방향 키와 자동 모드",
      "en": "Q01-03-06 · WALK six direction keys and auto modes"
    },
    "note": {
      "ko": "실습 모델 WALK · CH03 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model WALK · Companion clip for CH03. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-06-04",
    "youtube": "TfbT5OsNhOQ",
    "chapter": "CH06",
    "title": {
      "ko": "Q01-06-04 · 정면에서 본 FL 다리의 HX 움직임 (0° · 90° · 135°)",
      "en": "Q01-06-04 · Front view: FL leg HX rotation"
    },
    "note": {
      "ko": "실습 모델 LEG1 · CH06 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model LEG1 · Companion clip for CH06. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-06-05",
    "youtube": "o5VjY7x3caA",
    "chapter": "CH06",
    "title": {
      "ko": "Q01-06-05 · 옆에서 본 FL 다리의 HY 움직임 (0° · 90° · 180°)",
      "en": "Q01-06-05 · Side view: FL leg HY rotation"
    },
    "note": {
      "ko": "실습 모델 LEG1 · CH06 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model LEG1 · Companion clip for CH06. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-06-09",
    "youtube": "50A6oD0LrAs",
    "chapter": "CH06",
    "title": {
      "ko": "Q01-06-09 · LEG1 첫 실행 순서",
      "en": "Q01-06-09 · LEG1 first run sequence"
    },
    "note": {
      "ko": "실습 모델 LEG1 · CH06 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model LEG1 · Companion clip for CH06. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-07-05",
    "youtube": "m0m6OeGeEII",
    "chapter": "CH07",
    "title": {
      "ko": "Q01-07-05 · LEG1로 관절과 Port 맞춰 읽기",
      "en": "Q01-07-05 · LEG1 joint and Port mapping"
    },
    "note": {
      "ko": "실습 모델 LEG1 · CH07 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model LEG1 · Companion clip for CH07. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-08-08",
    "youtube": "hVDsZYuSxCA",
    "chapter": "CH08",
    "title": {
      "ko": "Q01-08-08 · LEG1 키 5 네 다리 HX 함께 벌리기",
      "en": "Q01-08-08 · LEG1 key 5: spread four HX joints"
    },
    "note": {
      "ko": "실습 모델 LEG1 · CH08 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model LEG1 · Companion clip for CH08. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-08-09",
    "youtube": "M5tl3vvNv4g",
    "chapter": "CH08",
    "title": {
      "ko": "Q01-08-09 · LEG1 키 6 HX → KN → HY를 1도씩 차례로",
      "en": "Q01-08-09 · LEG1 key 6: HX, KN, HY in 1° steps"
    },
    "note": {
      "ko": "실습 모델 LEG1 · CH08 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model LEG1 · Companion clip for CH08. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-08-10",
    "youtube": "7EiJ1EYDWAI",
    "chapter": "CH08",
    "title": {
      "ko": "Q01-08-10 · 왼쪽과 오른쪽 다리에 같은 W 보내기",
      "en": "Q01-08-10 · Sending the same W to left and right legs"
    },
    "note": {
      "ko": "실습 모델 LEG1 · CH08 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model LEG1 · Companion clip for CH08. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-09-09",
    "youtube": "mUJUvwJVX24",
    "chapter": "CH09",
    "title": {
      "ko": "Q01-09-09 · 같은 W가 지나가는 세 가지 경로",
      "en": "Q01-09-09 · Three routes taken by the same W command"
    },
    "note": {
      "ko": "실습 모델 LEG1 / LEG2 / WALK · CH09 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model LEG1 / LEG2 / WALK · Companion clip for CH09. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-10-05",
    "youtube": "3LWqYoJThjw",
    "chapter": "CH10",
    "title": {
      "ko": "Q01-10-05 · LEG2로 발끝 좌표 세 방향 읽기",
      "en": "Q01-10-05 · LEG2 three foot-coordinate directions"
    },
    "note": {
      "ko": "실습 모델 LEG2 · CH10 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model LEG2 · Companion clip for CH10. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-11-05",
    "youtube": "bgk67PDCbYM",
    "chapter": "CH11",
    "title": {
      "ko": "Q01-11-05 · LEG2 준비와 첫 조작",
      "en": "Q01-11-05 · LEG2 preparation and first control"
    },
    "note": {
      "ko": "실습 모델 LEG2 · CH11 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model LEG2 · Companion clip for CH11. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-12-07",
    "youtube": "PCtybYIKgvo",
    "chapter": "CH12",
    "title": {
      "ko": "Q01-12-07 · LEG2 화면의 네 단계 읽기",
      "en": "Q01-12-07 · Four stages on the LEG2 screen"
    },
    "note": {
      "ko": "실습 모델 LEG2 · CH12 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model LEG2 · Companion clip for CH12. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-13-05",
    "youtube": "J8coZgARoPc",
    "chapter": "CH13",
    "title": {
      "ko": "Q01-13-05 · 목표·FK·관절 제한을 나누어 읽기",
      "en": "Q01-13-05 · Reading target, FK and joint limits"
    },
    "note": {
      "ko": "실습 모델 LEG2 / LEG3 · CH13 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model LEG2 / LEG3 · Companion clip for CH13. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-14-06",
    "youtube": "mY9usKIUbZQ",
    "chapter": "CH14",
    "title": {
      "ko": "Q01-14-06 · LEG3 아홉 가지 검사 고르기",
      "en": "Q01-14-06 · LEG3: choose nine tests"
    },
    "note": {
      "ko": "실습 모델 LEG3 · CH14 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model LEG3 · Companion clip for CH14. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  },
  {
    "id": "Q01-15-08",
    "youtube": "LVrYq-LHVyI",
    "chapter": "CH15",
    "title": {
      "ko": "Q01-15-08 · ROLL_PITCH_YAW 첫 조작",
      "en": "Q01-15-08 · ROLL_PITCH_YAW first control"
    },
    "note": {
      "ko": "실습 모델 ROLL_PITCH_YAW · CH15 연계 영상. 그림 번호와 쪽수는 확정 인쇄본에서 다시 확인하세요.",
      "en": "Model ROLL_PITCH_YAW · Companion clip for CH15. Video ID is a permanent web identifier; the printed figure label may differ."
    }
  }
],
  "samples": []
};
