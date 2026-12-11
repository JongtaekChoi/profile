/**
 * 포트폴리오에 싣는 프로젝트 목록. **화면에서 분리한 단일 출처다.**
 *
 * 왜 떼어냈는가: 이 데이터는 `pages/Main.tsx` 안의 배열로 박혀 있었다.
 * 저장소의 실제 상태(마지막 활동, 아카이브 여부)와 여기 적힌 `status` 가
 * 어긋나는지 자동으로 검사하려면 데이터가 컴포넌트 밖에 있어야 한다.
 * TSX 안의 배열을 스크립트가 고치는 방식은 쉽게 깨진다.
 *
 * **문구는 사람이 쓴다.** 검사 스크립트는 어긋남을 알리는 데까지만 쓰고,
 * `status` 나 설명을 자동으로 바꾸지 않는다. "두 달 조용함" 과 "포기함" 은
 * 활동 기록만으로 구별할 수 없다.
 */

/** 프로젝트 썸네일에 그리는 도형. 이름 문자열로 분기하지 않기 위해 둔다. */
export type CatalogMark = "stitch" | "diamond" | "arrow" | "initials";

export type CatalogItem = {
  index: string;
  name: string;
  status: string;
  type: string;
  description: string;
  tags: string[];
  to: string;
  tone: "coral" | "blue" | "green";
  mark: CatalogMark;
  /** 어긋남 검사용. 화면에 쓰지 않는다. 저장소가 없으면 null. */
  repo: string | null;
};

export const catalog: CatalogItem[] = [
  {
    index: "01",
    name: "Scroll Stitch",
    status: "출시됨",
    type: "iOS",
    description:
      "스크롤하며 녹화한 화면에서 겹치는 부분을 찾아, 한 장의 긴 스크린샷으로 이어 붙입니다.",
    tags: ["SwiftUI", "Vision", "AVFoundation"],
    to: "/projects/scroll-stitch",
    tone: "coral",
    mark: "stitch",
    repo: "JongtaekChoi/scroll-stitch",
  },
  {
    index: "02",
    name: "Cube Brain Trainer",
    status: "출시됨",
    type: "iOS",
    description:
      "화면 속 큐브로 풀이 방법을 배우고 연습합니다. 어려운 단계를 반복하고 풀이 기록을 돌아볼 수 있습니다.",
    tags: ["React Native", "Expo", "TypeScript"],
    to: "/projects/cube-brain-trainer",
    tone: "blue",
    mark: "diamond",
    repo: "JongtaekChoi/cube-brain-trainer",
  },
  {
    index: "03",
    name: "축구 전술 보드",
    status: "출시됨",
    type: "iOS",
    description:
      "포메이션을 배치하고 선수를 움직여 전술을 설명합니다. 이동 경로를 그리고 전술판을 저장할 수 있습니다.",
    tags: ["React Native", "Reanimated", "SVG"],
    to: "/tactics-board",
    tone: "green",
    mark: "arrow",
    repo: "JongtaekChoi/tactics-board",
  },
];

export type WorkInProgress = {
  name: string;
  status: string;
  summary: string;
  stack: string;
  href: string;
  /** 어긋남 검사용. href 와 같은 저장소라도 비교하기 쉬운 형태로 따로 둔다. */
  repo: string | null;
};

export const selectedWork: WorkInProgress[] = [
  {
    name: "English Draftroom",
    status: "웹 서비스 · 개선 중",
    summary:
      "짧은 자유 영작에 AI 피드백을 제공하는 영어 글쓰기 공간. 교정과 자연스러운 표현 제안을 분리해 학습 흐름을 실험하고 있습니다.",
    stack: "Next.js · TypeScript · Firestore",
    href: "https://github.com/JongtaekChoi/english-draftroom",
    repo: "JongtaekChoi/english-draftroom",
  },
  {
    name: "한자도사",
    status: "교육 앱 · 개발 중",
    summary:
      "한자를 따라 쓰고 부적으로 요괴를 봉인하며 익히는 초등 한자 학습 앱. 8급 50자 코스를 목표로 제작 중입니다.",
    stack: "React Native · Expo · Skia",
    href: "https://github.com/JongtaekChoi/hanja-dosa",
    repo: "JongtaekChoi/hanja-dosa",
  },
  {
    name: "Luna Dungeon",
    status: "게임 · 프로토타입",
    summary:
      "격자형 던전 탐험, 레버와 문 퍼즐, 턴제 전투를 실험 중인 1인칭 RPG. 현재 B1 수직 슬라이스를 검증하고 있습니다.",
    stack: "Godot · GDScript",
    href: "https://github.com/JongtaekChoi/luna-dungeon",
    repo: "JongtaekChoi/luna-dungeon",
  },
  {
    name: "Manga Translator Viewer",
    status: "개발 도구 · 품질 검증",
    summary:
      "만화 이미지의 텍스트를 인식·번역하고 원문 자리를 다시 그리는 크롬 확장·로컬 서버 실험입니다.",
    stack: "Chrome Extension · Python · Vision OCR",
    href: "https://github.com/JongtaekChoi/manga-translator-viewer",
    repo: "JongtaekChoi/manga-translator-viewer",
  },
  {
    name: "Claude Telegram Bot",
    status: "오픈소스 도구",
    summary:
      "텔레그램으로 로컬 Claude Code·Codex 에이전트를 호출하고 결과를 받아보는 Node.js 기반 브리지입니다.",
    stack: "Node.js · Telegram · CLI Agents",
    href: "https://github.com/JongtaekChoi/claude-telegram-bot",
    repo: "JongtaekChoi/claude-telegram-bot",
  },
];
