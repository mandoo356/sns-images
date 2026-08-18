// 이 파일은 자동 생성됩니다. 직접 수정하지 마세요.
// 생성: tistory 프로젝트의 `python src/site_sync.py`
// 티스토리에 발행된 기업교육 후기 기록입니다.
// 모집 중인 유료 공개과정(courses 배열)과는 성격이 다르므로 섞지 마세요.

export type TrainingRecord = {
  id: string;
  title: string;
  date: string;      // YYYY-MM-DD
  summary: string;
  thumbnail: string; // public/ 기준 경로 (없으면 빈 문자열)
  tags: string[];
  url: string;       // 티스토리 원문
};

export const trainingLog: TrainingRecord[] = [
  {
    id: "224382412788",
    title: "AI로 블로그·인스타·유튜브 자동 발행 세팅하는 법 (실제 해본 순서 정리)",
    date: "2026-08-18",
    summary: "교육을 마치고 나면 기록이 남지 않는다. 사진은 폴더에 쌓이는데, 블로그에 옮기고 인스타용으로 자르고 쇼츠까지 만들려면 하루가 통째로 들어간다. 결국 안 하게 된다.",
    thumbnail: "",
    tags: ["AI자동화", "SNS자동발행", "블로그자동화", "인스타그램API"],
    url: "https://story86209.tistory.com/1"
  }
];
