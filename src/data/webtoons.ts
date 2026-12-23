/** WEBTOON 작품 목록 화면에서 2026-12-23에 확인한 값 */
export const webtoonAuthorUrl = "https://www.webtoons.com/p/community/en/u/_mjr7e8";

const list = (slug: string, titleNo: number) =>
  `https://www.webtoons.com/en/canvas/${slug}/list?title_no=${titleNo}`;

export const webtoons = [
  { title: "The Shop That Lends Rain", genre: "판타지", episodes: 6, completed: true, url: list("the-shop-that-lends-rain", 1176364),
    summary: "작은 수리점이 빌려주는 우산. 비가 개면 잊고 있던 약속이 떠오릅니다." },
  { title: "My Date Keeps Getting Taller", genre: "로맨스", episodes: 3, completed: true, url: list("my-date-keeps-getting-taller", 1176430),
    summary: "몸을 줄일 수 있는 거인 세라의 첫 데이트. 웃음이 터지자 작은 카페 탁자가 맞지 않게 됩니다." },
  { title: "One Line Before Curtain", genre: "코미디", episodes: 4, completed: true, url: list("one-line-before-curtain", 1176501),
    summary: "첫 아마추어 연극에서 대사가 딱 한 줄인 준. 그 한 줄이 생각보다 쉽지 않습니다." },
  { title: "My Shadow Takes Wednesdays Off", genre: "일상", episodes: 8, completed: true, url: list("my-shadow-takes-wednesdays-off", 1176676),
    summary: "수요일마다 그림자가 혼자 외출하는 편집자 베라의 조용한 코미디입니다." },
  { title: "After the Last Fast Song", genre: "로맨스", episodes: 10, completed: true, url: list("after-the-last-fast-song", 1176997),
    summary: "결혼식장에서 디저트 포크 두 개로 탈출 신호를 정한 레나와 오언의 이야기입니다." },
  { title: "No Tricks for the Camera", genre: "일상", episodes: 6, completed: true, url: list("no-tricks-for-the-camera", 1177490),
    summary: "보호소의 조용한 고양이 미소를 위해 입양 영상을 만드는 니아. 빠진 장면이 이야기를 바꿉니다." },
  { title: "Applause in Room 306", genre: "일상", episodes: 3, completed: true, url: list("applause-in-room-306", 1178258),
    summary: "객실 점검 중 뜻밖의 곳에서 박수 소리를 들은 아이리스가 단서를 따라갑니다." },
  { title: "The Final Fold", genre: "드라마", episodes: 1, completed: false, url: list("the-final-fold", 1181373),
    summary: "남의 전시를 설치해 온 Dae가 자기 이름을 건 종이접기 작품에 도전합니다." },
];
