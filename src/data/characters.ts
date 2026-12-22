// 자동 생성: scripts/build_characters.py (PL-M4-CHARACTER)
export type Character = {slug:string;name:string;image:string|null;group:string;concept:string;logline:string;keywords:string[];signature:string;episodes:string[];featured:boolean;wide:boolean;focus:string;phrase?:string;likes?:string;relations?:{name:string;text:string}[];moods?:string[]};

export const characters: Character[] = [
 {
  "slug": "rollu",
  "name": "롤루",
  "image": "/characters/rollu.webp",
  "group": "솔바람 지붕뜰",
  "concept": "무당벌레",
  "logline": "툭하면 뒤집히는 동글동글 무당벌레. 뒤집혀도 괜찮다, 혼자 다시 일어서면 되니까",
  "keywords": [
   "씩씩함",
   "덜렁거림",
   "긍정"
  ],
  "signature": "뒤집힌 채 다리를 모으고 잠깐 하늘을 본다, 몸에 힘을 모으는 '일어날 준비'",
  "phrase": "괜찮아, 또 일어나면 돼.",
  "likes": "조약돌 길 굴러가기, 다시 일어선 순간, 하늘 보기(뒤집혔을 때만 보이는)",
  "relations": [
   {
    "name": "하무",
    "text": "일으켜 주지 않고 옆에서 기다려 주는 친구. 롤루가 가장 고마워하는 방식"
   },
   {
    "name": "푸고",
    "text": "조약돌 길 이웃. 롤루가 굴러가면 푸고의 띠가 위험해진다"
   },
   {
    "name": "깜비",
    "text": "밤에 뒤집혔을 때 옆을 비춰 준 친구"
   }
  ],
  "episodes": [
   "재채기 한 번에 뒤집혀 처음으로 밤하늘을 오래 본다",
   "누모가 팔로 일으켜 주려 하자 롤루가 '잠깐, 내가 할게'라고 몸짓한다",
   "가을 낙엽 길에서 연달아 세 번 뒤집힌다"
  ],
  "moods": [
   "또 뒤집혔다",
   "괜찮아!",
   "영차",
   "하늘 좋다"
  ],
  "featured": true,
  "focus": "50% 50%",
  "wide": true
 },
 {
  "slug": "ommi",
  "name": "옴미",
  "image": "/characters/ommi.webp",
  "group": "솔바람 지붕뜰",
  "concept": "다리 달린 물그릇",
  "logline": "마른 화분을 보면 그냥 지나치지 못하는 노란 물그릇. 물 한 모금을 나눠 주러 세 발로 또각또각 걸어간다",
  "keywords": [
   "성실함",
   "조심성",
   "나눔"
  ],
  "signature": "화분 앞에 멈춰 서서 물끄러미 바라본다",
  "phrase": "한 모금이면 돼.",
  "likes": "잔잔한 물결, 새싹이 고개를 드는 순간, 수평",
  "relations": [
   {
    "name": "누모",
    "text": "물을 함께 맡는 사이(위 누모 카드 참조)"
   },
   {
    "name": "나즌",
    "text": "옴미가 물을 준 화분에 꽃이 피면 나즌이 제일 먼저 날아온다. 옴미는 나즌이 꽃을 알려 주러 올 때를 기다린다"
   },
   {
    "name": "깜비",
    "text": "새벽 이슬이 어디 맺히는지 알려 주는 친구"
   }
  ],
  "episodes": [
   "잎 두 장이 처진 화분 앞에서 물을 줄지 말지 한참 고민한다",
   "소나기가 와서 그릇이 가득 차 버려 한 걸음도 못 움직인다",
   "누모와 물을 나눠 담아 두 화분을 동시에 살린다"
  ],
  "moods": [
   "한 모금 줄게",
   "찰랑찰랑",
   "조심조심",
   "다 컸네"
  ],
  "featured": true,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "rupa",
  "name": "루파",
  "image": "/characters/rupa.webp",
  "group": "솔바람 지붕뜰",
  "concept": "레서판다",
  "logline": "귀 뒤가 간질간질하면 하던 일을 멈추고 꼭 정리부터 하는 레서판다. 뜰에서 제일 깔끔하고, 제일 자주 멈칫한다",
  "keywords": [
   "꼼꼼함",
   "수줍음",
   "다정함"
  ],
  "signature": "귀 뒤를 앞발로 살짝 만지고, 다시 하던 일로 돌아간다",
  "phrase": "잠깐, 귀 좀.",
  "likes": "줄무늬 꼬리를 가지런히 두는 것, 바스락거리는 마른 잎, 조용한 오후",
  "relations": [
   {
    "name": "하무",
    "text": "해바닥 단짝. 하무가 자는 동안 루파는 하무 털에 붙은 잎을 떼 준다"
   },
   {
    "name": "푸고",
    "text": "루파는 푸고의 띠가 돌 위에 반듯이 놓였는지 늘 신경 쓴다. 푸고는 그게 조금 고맙고 조금 귀찮다"
   },
   {
    "name": "다이벳",
    "text": "다이벳이 덩굴 틈에서 빤히 보면 루파는 눈을 감아 버린다. 서로 부끄럼쟁이라 친해지는 데 오래 걸린다"
   }
  ],
  "episodes": [
   "가을바람에 낙엽이 끝없이 떨어져 루파의 '정리'가 끝나지 않는다",
   "다이벳과 눈이 마주쳐 둘 다 동시에 눈을 감는다",
   "하무 등에 붙은 잎을 떼려다 하무가 깨어 버린다"
  ],
  "moods": [
   "부끄부끄",
   "잠깐만",
   "정리 끝",
   "흐음?"
  ],
  "featured": true,
  "focus": "50% 15%",
  "wide": false
 },
 {
  "slug": "hamu",
  "name": "하무",
  "image": "/characters/hamu.webp",
  "group": "솔바람 지붕뜰",
  "concept": "카피바라",
  "logline": "해바닥 한가운데서 가장 오래 낮잠을 자는 카피바라. 졸려도 친구가 부르면 꼭 한쪽 눈은 떠 준다",
  "keywords": [
   "느긋함",
   "든든함",
   "잠꾸러기"
  ],
  "signature": "크게 하품 한 번, 다시 편안한 얼굴",
  "phrase": "…잠깐만, 반만 자고.",
  "likes": "해가 오래 머무는 바닥, 옆에 누가 기대 앉는 것, 미지근한 물웅덩이",
  "relations": [
   {
    "name": "루파",
    "text": "해바닥을 나눠 쓰는 단짝. 루파가 귀를 고를 때 하무는 옆에서 존다"
   },
   {
    "name": "롤루",
    "text": "롤루가 뒤집히면 하무는 일으켜 주지 않고 옆에 누워 같이 기다린다. 롤루는 그게 제일 좋다"
   },
   {
    "name": "나즌",
    "text": "늘 바쁜 나즌이 하무 등에 잠깐 앉아 쉬어 가는 사이(나즌이 쉬는 유일한 자리)"
   }
  ],
  "episodes": [
   "하품이 전염돼 뜰의 친구들이 차례로 하품하는 오후",
   "그늘이 생겨 해바닥 자리를 옮겨야 하는데, 옮기기가 너무 귀찮다",
   "나즌이 하무 등에 앉아 처음으로 날개를 멈추고 쉬어 본다"
  ],
  "moods": [
   "쿨쿨",
   "하아암",
   "괜찮아",
   "따뜻해"
  ],
  "featured": true,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "kkambi",
  "name": "깜비",
  "image": "/characters/kkambi.webp",
  "group": "솔바람 지붕뜰",
  "concept": "반딧불이",
  "logline": "이끼 바위에 사는 짙은 자두빛 반딧불이. 배의 호박빛을 깜빡이지 않고 조용히 켜 둔 채, 밤마다 이슬 한 방울을 지킨다",
  "keywords": [
   "차분함",
   "집중력",
   "밤지기"
  ],
  "signature": "한 곳을 오래, 끝까지 바라본다",
  "phrase": "쉿, 아직 거기 있어.",
  "likes": "맑은 이슬 한 방울, 고요한 밤, 자기 빛이 물에 비치는 것",
  "relations": [
   {
    "name": "베시",
    "text": "밤에 깨어 있는 둘뿐인 친구. 베시가 선을 긋고 나면 깜비가 그 안쪽을 비춘다"
   },
   {
    "name": "옴미",
    "text": "새벽 이슬을 알려 주는 사이"
   },
   {
    "name": "누모",
    "text": "깜비 빛이 웅덩이에 비치는 걸 좋아하는 누모 덕분에, 깜비는 자기 빛이 쓸모 있다고 느낀다"
   }
  ],
  "episodes": [
   "이슬이 두 방울이 되어 어느 쪽을 볼지 고민한다",
   "롤루가 밤에 뒤집혀 깜비가 그 옆을 밤새 비춰 준다",
   "아침이 왔는데도 이슬을 보느라 잠자리를 놓친다"
  ],
  "moods": [
   "쉿",
   "지켜볼게",
   "졸려",
   "반짝 고마워"
  ],
  "featured": true,
  "focus": "50% 20%",
  "wide": false
 },
 {
  "slug": "pugo",
  "name": "푸고",
  "image": "/characters/pugo.webp",
  "group": "솔바람 지붕뜰",
  "concept": "주름 몸통 친구",
  "logline": "조약돌 길 끝에 사는 주름진 원통 친구. 산호색 띠를 늘 같은 돌 위에 얹어 두고, 바람에 밀리면 노즐 코로 '후' 불어 제자리를 확인한다",
  "keywords": [
   "고집",
   "성실",
   "엉뚱함"
  ],
  "signature": "띠가 얹힌 돌을 옆에서 가만히 바라본다",
  "phrase": "띠, 그대로.",
  "likes": "산호색 띠, 띠를 얹어 두는 그 돌, 주름을 접었다 펴는 느낌",
  "relations": [
   {
    "name": "롤루",
    "text": "조약돌 길 이웃. 롤루가 굴러오면 푸고는 띠가 밀릴까 봐 긴장하지만 결국 늘 지켜봐 준다"
   },
   {
    "name": "루파",
    "text": "띠를 반듯하게 놓아 주려는 루파와, '내 방식대로' 두고 싶은 푸고"
   },
   {
    "name": "누모",
    "text": "바람에 날아간 띠를 팔로 잡아 준 적이 있다(제안)"
   }
  ],
  "episodes": [
   "바람에 띠가 날아가 뜰 친구들이 함께 찾아 나선다",
   "루파가 띠를 '반듯하게' 고쳐 놓자 푸고가 다시 원래대로 되돌린다",
   "롤루가 굴러와 띠가 얹힌 돌에 부딪힐 뻔한다"
  ],
  "moods": [
   "띠 그대로!",
   "후-",
   "어디 갔지?",
   "쭈글"
  ],
  "featured": true,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "numo",
  "name": "누모",
  "image": "/characters/numo.webp",
  "group": "솔바람 지붕뜰",
  "concept": "문어",
  "logline": "모래 웅덩이에 사는 산호빛 꼬마 문어. 여덟 팔로 여덟 가지를 한꺼번에 도우려다 팔끝이 자꾸 동그랗게 말린다",
  "keywords": [
   "오지랖",
   "상냥함",
   "산만함"
  ],
  "signature": "팔끝이 하나씩 동그랗게 말린다",
  "phrase": "팔 하나 남았어!",
  "likes": "고운 모래 감촉, 팔끝을 동그랗게 마는 것, 누가 도와 달라고 하는 것",
  "relations": [
   {
    "name": "옴미",
    "text": "물 친구. 옴미 그릇의 물과 누모 웅덩이의 물은 같은 물이라 둘은 서로 물을 맡겨 둔다"
   },
   {
    "name": "루파",
    "text": "손이 닿지 않는 귀 뒤를 긁어 주는 사이"
   },
   {
    "name": "깜비",
    "text": "밤에 깜비 배빛이 웅덩이에 비치는 걸 누모가 제일 좋아한다"
   }
  ],
  "episodes": [
   "여덟 팔로 여덟 친구를 동시에 도우려다 팔이 엉킨다",
   "한여름 웅덩이가 줄어 옴미가 물을 나눠 준다",
   "팔끝 말기 놀이를 롤루가 따라 하다 몸 전체가 굴러간다"
  ],
  "moods": [
   "도와줄게",
   "엉켰다",
   "헤헤",
   "기다려"
  ],
  "featured": true,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "daivet",
  "name": "다이벳",
  "image": "/characters/daivet.webp",
  "group": "솔바람 지붕뜰",
  "concept": "깡충거미",
  "logline": "덩굴 틈에서 큰 눈으로 빼꼼 내다보는 보송한 깡충거미. 반쪽 인사가 최선이지만, 뜰에서 일어난 일은 누구보다 잘 안다",
  "keywords": [
   "호기심",
   "수줍음",
   "관찰력"
  ],
  "signature": "덩굴·받침대 뒤에서 큰 눈만 빼꼼",
  "phrase": "…나 여기 있어.",
  "likes": "높은 곳에서 내려다보기, 작은 움직임 찾기, 따뜻한 덩굴 그늘",
  "relations": [
   {
    "name": "루파",
    "text": "둘 다 부끄럼쟁이. 눈 마주치면 둘 다 숨는다"
   },
   {
    "name": "푸고",
    "text": "바람에 날아간 띠가 어디 떨어졌는지 본 친구(제안: 띠 찾기 에피소드의 해결 열쇠)"
   },
   {
    "name": "롤루",
    "text": "겁이 없는 롤루가 다이벳에게 먼저 다가가는 첫 친구"
   }
  ],
  "episodes": [
   "반쪽 인사를 온쪽 인사로 바꾸려고 하루 종일 연습한다",
   "푸고의 띠가 어디 떨어졌는지 다이벳만 알고 있다",
   "롤루가 뒤집힌 자리를 높은 곳에서 보고 하무를 깨우러 간다(직접 일으키지 않고 '기다려 줄 친구'를 데려옴)"
  ],
  "moods": [
   "빼꼼",
   "다 봤어",
   "부끄",
   "깡충!"
  ],
  "featured": true,
  "focus": "50% 45%",
  "wide": false
 },
 {
  "slug": "veshi",
  "name": "베시",
  "image": "/characters/veshi.webp",
  "group": "솔바람 지붕뜰",
  "concept": "정원지기 마법사",
  "logline": "지붕뜰을 돌보는 정원지기. 해가 지면 난간 끝에 서서 두 손목 사이로 가느다란 보랏빛 아치를 그어, 뜰의 하루를 조용히 '닫아' 준다",
  "keywords": [
   "침착함",
   "책임감",
   "말없는 다정함"
  ],
  "signature": "두 팔을 아래쪽으로 낮게 벌린 V 자세로 서서 손목 사이에 보랏빛 아치를 유지한다",
  "phrase": "오늘도 닫을게.",
  "likes": "해 질 녘의 정적, 불 켜지는 도시를 내려다보는 것, 아침에 친구들이 무사한 것",
  "relations": [
   {
    "name": "깜비",
    "text": "밤의 동료. 말 없이 서로의 자리를 아는 사이"
   },
   {
    "name": "하무",
    "text": "베시가 유일하게 직접 손을 뻗어 쓰다듬는 친구"
   },
   {
    "name": "옴미",
    "text": "베시가 아침에 남겨 둔 물로 옴미가 하루를 시작한다(간접적 관계)"
   }
  ],
  "episodes": [
   "첫 서리 밤, 선을 평소보다 일찍 긋는다",
   "아치를 긋기 직전 롤루가 선 밖에서 뒤집혀 있어, 베시가 조용히 기다린다",
   "친구들이 베시의 낮 모습을 찾아다니지만 끝내 못 찾는다(답은 시청자만 앎: 낮잠)"
  ],
  "moods": [
   "오늘도 수고했어",
   "쉿, 닫을게",
   "잘 자",
   "지켜볼게"
  ],
  "featured": true,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "najeun",
  "name": "나즌",
  "image": "/characters/najeun.webp",
  "group": "솔바람 지붕뜰",
  "concept": "꿀벌",
  "logline": "꽃 마루의 첫 꽃을 누구보다 먼저 알아채는 보송한 꿀벌. 네 장의 날개로 늘 바쁘지만, 꽃 위에서는 내려앉지 않고 한참 떠서 바라본다",
  "keywords": [
   "부지런함",
   "설렘",
   "예의 바름"
  ],
  "signature": "꽃 위 같은 높이에 떠서 네 날개를 빠르게 떤다",
  "phrase": "피었다, 피었어!",
  "likes": "갓 핀 크림색 꽃, 아침 햇살, 친구에게 꽃 소식을 알리는 것",
  "relations": [
   {
    "name": "옴미",
    "text": "옴미가 물 준 화분의 꽃을 알려 주는 사이"
   },
   {
    "name": "하무",
    "text": "유일하게 앉아 쉬는 자리"
   },
   {
    "name": "롤루",
    "text": "같은 곤충 친구. 롤루가 뒤집히면 나즌은 위에서 맴돌며 '괜찮아?' 하고 지켜본다"
   }
  ],
  "episodes": [
   "봄 첫 꽃이 피는 순간을 보려고 꽃 위에서 아침 내내 떠 있는다",
   "비 오는 날 날개가 무거워 하무 등에서 하루를 보낸다",
   "꽃잎에 내려앉을지 말지 고민하다 결국 하무 코 위에 앉는다"
  ],
  "moods": [
   "피었다!",
   "바빠 바빠",
   "잠깐 쉴래",
   "안녕 꽃아"
  ],
  "featured": true,
  "focus": "15% 50%",
  "wide": true
 },
 {
  "slug": "reinu",
  "name": "레이누",
  "image": "/characters/reinu.webp",
  "group": "동물 친구들",
  "concept": "플라밍고",
  "logline": "바닥에 떨어진 것은 뭐든 살펴봐야 하는 수집가 플라밍고",
  "keywords": [
   "꼼꼼함",
   "호기심",
   "느림"
  ],
  "signature": "긴 목을 낮춰 바닥을 들여다본다",
  "episodes": [
   "비슷한 조약돌 두 개 중 하나를 고르지 못한다",
   "주운 깃털의 주인이 자기였음을 알게 된다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "oselin",
  "name": "오세린",
  "image": "/characters/oselin.webp",
  "group": "동물 친구들",
  "concept": "해마",
  "logline": "물살이 세도 줄기를 놓지 않는 바닷속의 오래된 파수꾼",
  "keywords": [
   "묵직함",
   "참을성",
   "책임감"
  ],
  "signature": "꼬리로 줄기를 감고 몸을 곧게 세운다",
  "episodes": [
   "떠내려온 작은 생물에게 붙잡을 자리를 내준다",
   "물살이 멎은 뒤에야 천천히 고개를 돌린다"
  ],
  "featured": false,
  "focus": "50% 5%",
  "wide": false
 },
 {
  "slug": "orzen",
  "name": "오르젠",
  "image": "/characters/orzen-v2.webp",
  "group": "사물·로봇·식물",
  "concept": "두 바퀴 레이싱 로봇",
  "logline": "빨리 달리고 싶지만 출발 신호를 꼭 지키는 레이싱 로봇",
  "keywords": [
   "승부욕",
   "규칙 엄수",
   "조바심"
  ],
  "signature": "주황 불빛을 깜빡이며 차체를 낮춘다",
  "episodes": [
   "신호가 안 켜져 하루 종일 출발선에 선다",
   "느린 친구를 앞세우고 뒤따라 굴러간다"
  ],
  "featured": false,
  "focus": "50% 45%",
  "wide": false
 },
 {
  "slug": "nerion",
  "name": "네리온",
  "image": "/characters/nerion.webp",
  "group": "동물 친구들",
  "concept": "닥스훈트",
  "logline": "짧은 다리로도 늘 앞장서야 직성이 풀리는 산책 대장",
  "keywords": [
   "당당함",
   "끈질김",
   "모험심"
  ],
  "signature": "옆모습으로 곧게 서서 코를 앞으로 내민다",
  "episodes": [
   "낮은 문턱을 큰 산처럼 진지하게 넘는다",
   "앞장섰다가 길이 끝나자 그대로 멈춘다"
  ],
  "featured": false,
  "focus": "50% 50%",
  "wide": false
 },
 {
  "slug": "deloa",
  "name": "델로아",
  "image": "/characters/deloa.webp",
  "group": "사람 캐릭터",
  "concept": "비늘 팔의 장인",
  "logline": "망가진 물건에서 다시 쓸 조각을 찾아내는 장인",
  "keywords": [
   "섬세함",
   "고집",
   "너그러움"
  ],
  "signature": "비늘 팔을 들어 빛에 비춰 본다",
  "episodes": [
   "남의 흠집은 고치면서 자기 것은 미룬다",
   "버려진 조각 셋으로 작은 선물을 만든다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "ermo",
  "name": "에르모",
  "image": "/characters/ermo.webp",
  "group": "동물 친구들",
  "concept": "레오파드게코",
  "logline": "무엇이든 처음 본 것처럼 반기는 눈 큰 게코",
  "keywords": [
   "해맑음",
   "호기심",
   "덜렁댐"
  ],
  "signature": "큰 눈을 뜨고 고개를 번쩍 든다",
  "episodes": [
   "자기 꼬리를 낯선 손님으로 착각한다",
   "조약돌에게 자리를 양보한다"
  ],
  "featured": false,
  "focus": "100% 50%",
  "wide": true
 },
 {
  "slug": "teru",
  "name": "테루",
  "image": "/characters/teru.webp",
  "group": "동물 친구들",
  "concept": "너구리",
  "logline": "선 하나를 넘을지 말지로 하루를 고민하는 장난꾸러기 너구리",
  "keywords": [
   "장난기",
   "눈치",
   "손재주"
  ],
  "signature": "몸은 두고 고개만 돌려 눈치를 본다",
  "episodes": [
   "바닥의 선을 '넘지 않는 놀이'로 만든다",
   "숨겨 둔 반짝이는 것을 어디 뒀는지 다시 확인한다"
  ],
  "featured": false,
  "focus": "50% 46%",
  "wide": false
 },
 {
  "slug": "nuren",
  "name": "누렌",
  "image": "/characters/nuren.webp",
  "group": "동물 친구들",
  "concept": "고등어태비 고양이",
  "logline": "소리 날 만한 것은 전부 확인해야 마음이 놓이는 동네 순찰 고양이",
  "keywords": [
   "경계심",
   "부지런함",
   "겁 많은 용기"
  ],
  "signature": "네 발로 선 채 고개만 먼저 돌려 살핀다",
  "episodes": [
   "수상한 그림자를 쫓았는데 자기 꼬리 그림자였다",
   "순찰을 마친 뒤에야 안심하고 눕는다"
  ],
  "featured": false,
  "focus": "50% 48%",
  "wide": false
 },
 {
  "slug": "ruon",
  "name": "루온",
  "image": "/characters/ruon.webp",
  "group": "동물 친구들",
  "concept": "메인쿤 고양이",
  "logline": "큰 몸집과 달리 작은 것 앞에서 한없이 조심스러운 고양이",
  "keywords": [
   "너그러움",
   "조심성",
   "위풍당당"
  ],
  "signature": "풍성한 꼬리를 천천히 한 번 흔든다",
  "episodes": [
   "작은 새싹 화분을 피해 빙 돌아간다",
   "친구가 털 속에 기대도 모른 척해 준다"
  ],
  "featured": false,
  "focus": "50% 38%",
  "wide": false
 },
 {
  "slug": "serun",
  "name": "세룬",
  "image": "/characters/serun.webp",
  "group": "동물 친구들",
  "concept": "검은발족제비",
  "logline": "긴 몸을 쭉 늘여 궁금한 것을 끝까지 확인하는 족제비",
  "keywords": [
   "호기심",
   "대담함",
   "장난"
  ],
  "signature": "몸을 낮게 늘이고 코를 앞으로 뻗는다",
  "episodes": [
   "긴 통로를 발견하고 들어갈지 저울질한다",
   "양말 한 짝을 보물처럼 모아 둔다"
  ],
  "featured": false,
  "focus": "50% 50%",
  "wide": false
 },
 {
  "slug": "kerdo",
  "name": "케르도",
  "image": "/characters/kerdo.webp",
  "group": "사물·로봇·식물",
  "concept": "역삼각 로봇",
  "logline": "힘은 센데 작은 것을 다룰 때 제일 긴장하는 로봇",
  "keywords": [
   "듬직함",
   "서툶",
   "순함"
  ],
  "signature": "양팔을 늘어뜨리고 상체를 살짝 숙인다",
  "episodes": [
   "꽃 한 송이를 옮기는 데 온 힘을 조절한다",
   "충전 중에도 자세를 바르게 유지한다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "volen",
  "name": "볼렌",
  "image": "/characters/volen.webp",
  "group": "사람 캐릭터",
  "concept": "이야기를 들어주는 사람",
  "logline": "의자에 앉아 누구의 이야기든 끝까지 들어주는 사람",
  "keywords": [
   "푸근함",
   "인내",
   "익살"
  ],
  "signature": "두 손을 무릎에 올리고 웃는다",
  "episodes": [
   "듣다가 졸았는데 상담이 잘됐다는 인사를 받는다",
   "자리를 비운 사이 의자를 차지당한다"
  ],
  "featured": false,
  "focus": "50% 22%",
  "wide": false
 },
 {
  "slug": "vasena",
  "name": "바세나",
  "image": "/characters/vasena.webp",
  "group": "동물 친구들",
  "concept": "산양 영주",
  "logline": "높은 바위의 질서를 지키며 먼저 양보하는 법을 배우는 산양 영주",
  "keywords": [
   "위엄",
   "공정함",
   "무뚝뚝함"
  ],
  "signature": "턱을 당기고 네 발로 단단히 선다",
  "episodes": [
   "두 손님의 자리 다툼에 자기 자리를 내준다",
   "뿔에 걸린 화관을 떼지 못한 채 점잖게 군다"
  ],
  "featured": false,
  "focus": "50% 53%",
  "wide": false
 },
 {
  "slug": "rasen",
  "name": "라센",
  "image": "/characters/rasen.webp",
  "group": "사람 캐릭터",
  "concept": "무뚝뚝한 일꾼",
  "logline": "말보다 먼저 짐을 들어 주는 무뚝뚝한 일꾼",
  "keywords": [
   "묵묵함",
   "성실함",
   "쑥스러움"
  ],
  "signature": "팔을 내리고 옆으로 선 채 눈길만 준다",
  "episodes": [
   "고맙다는 말을 피해 빠져나갈 궁리를 한다",
   "작은 화분 하나를 양손으로 조심히 옮긴다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "irko",
  "name": "이르코",
  "image": "/characters/irko.webp",
  "group": "사물·로봇·식물",
  "concept": "세 다리 측량 로봇",
  "logline": "세 다리로 어디든 수평을 맞추는 측량 로봇",
  "keywords": [
   "정확함",
   "고집",
   "신중함"
  ],
  "signature": "세 다리를 딛고 몸통 각도를 조절한다",
  "episodes": [
   "바닥이 기울자 자기만 똑바르다고 주장한다",
   "의자 다리가 네 개인 것을 이해하지 못한다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "varnon",
  "name": "바르논",
  "image": "/characters/varnon.webp",
  "group": "사물·로봇·식물",
  "concept": "납작한 구조 로봇",
  "logline": "말없이 납작 엎드려 누구든 태워 나르는 구조 로봇",
  "keywords": [
   "헌신",
   "과묵함",
   "침착"
  ],
  "signature": "네 지지발을 낮춰 평판을 내린다",
  "episodes": [
   "다친 장난감을 조심히 실어 옮긴다",
   "아무것도 안 실은 날 빈 판을 반듯하게 유지한다"
  ],
  "featured": false,
  "focus": "50% 53%",
  "wide": false
 },
 {
  "slug": "ardella",
  "name": "아르델라",
  "image": "/characters/ardella.webp",
  "group": "사물·로봇·식물",
  "concept": "꼬인 새싹",
  "logline": "두 줄기가 한 몸으로 꼬여 결정도 늘 둘이 함께하는 새싹",
  "keywords": [
   "다정함",
   "우유부단",
   "낙천"
  ],
  "signature": "두 잎을 천천히 모았다가 벌린다",
  "episodes": [
   "햇빛 방향을 두고 두 잎의 의견이 갈린다",
   "떨어진 물방울을 두 잎이 나눠 받는다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "arimu",
  "name": "아리무",
  "image": "/characters/arimu.webp",
  "group": "동물 친구들",
  "concept": "아홀로틀",
  "logline": "모래 바닥에서 아무도 못 본 작은 변화를 먼저 알아채는 아홀로틀",
  "keywords": [
   "신중함",
   "관찰력",
   "수줍음"
  ],
  "signature": "바닥에 배를 붙인 채 눈만 깜빡이며 기다린다",
  "episodes": [
   "조약돌 하나가 옮겨진 것을 알고 제자리에 돌려놓고 싶어 한다",
   "빛 무늬가 지나갈 때마다 따라갈지 말지 고민한다"
  ],
  "featured": false,
  "focus": "50% 47%",
  "wide": false
 },
 {
  "slug": "geru",
  "name": "게루",
  "image": "/characters/geru.webp",
  "group": "동물 친구들",
  "concept": "레오파드게코",
  "logline": "따뜻한 모래 한 자리를 찾으면 세상 걱정을 끄는 게코",
  "keywords": [
   "게으름",
   "태평함",
   "입맛이 까다로움"
  ],
  "signature": "눈을 천천히 감고 턱을 바닥 가까이 낮춘다",
  "episodes": [
   "햇볕 자리가 옮겨 가 마지못해 따라간다",
   "낮잠 중에 다가온 작은 잎을 실눈으로 확인한다"
  ],
  "featured": false,
  "focus": "50% 52%",
  "wide": false
 },
 {
  "slug": "runel",
  "name": "루넬",
  "image": "/characters/runel.webp",
  "group": "동물 친구들",
  "concept": "골든리트리버",
  "logline": "햇살이 드는 곳이면 누구든 함께 앉자고 하는 리트리버",
  "keywords": [
   "온화함",
   "친절",
   "낙천"
  ],
  "signature": "고개를 살짝 들고 햇빛 쪽을 바라본다",
  "episodes": [
   "혼자 남은 친구 옆에 말없이 서 준다",
   "아끼는 햇살 자리를 반으로 나눈다"
  ],
  "featured": false,
  "focus": "50% 40%",
  "wide": false
 },
 {
  "slug": "lisvea",
  "name": "리스베아",
  "image": "/characters/lisvea.webp",
  "group": "사람 캐릭터",
  "concept": "운동선수",
  "logline": "0.1초보다 오늘의 자세 하나를 더 소중히 여기는 선수",
  "keywords": [
   "성실함",
   "승부욕",
   "담백함"
  ],
  "signature": "선 앞에서 숨을 고르며 어깨를 내린다",
  "episodes": [
   "라이벌이 결석한 날 기록이 안 나온다",
   "쉬는 법을 훈련처럼 연습한다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "remoa",
  "name": "르모아",
  "image": "/characters/remoa.webp",
  "group": "사람 캐릭터",
  "concept": "중재인",
  "logline": "모두의 말이 끝날 때까지 기다리는 중재인",
  "keywords": [
   "차분함",
   "공정함",
   "속은 다급함"
  ],
  "signature": "두 손을 내리고 똑바로 서서 눈만 움직인다",
  "episodes": [
   "양쪽 다 맞다고 하다 결정이 늦어진다",
   "혼자 있을 때만 큰 한숨을 쉰다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "evrisa",
  "name": "에브리사",
  "image": "/characters/evrisa.webp",
  "group": "사람 캐릭터",
  "concept": "공연자",
  "logline": "무대 뒤에서는 떨지만 조명이 켜지면 가장 크게 서는 공연자",
  "keywords": [
   "대담함",
   "예민함",
   "연습벌레"
  ],
  "signature": "턱을 들고 두 발을 벌려 선다",
  "episodes": [
   "관객이 한 명뿐인 날에도 전력을 다한다",
   "행운의 동작을 빠뜨려 처음부터 다시 선다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "veldak",
  "name": "벨다크",
  "image": "/characters/veldak.webp",
  "group": "사람 캐릭터",
  "concept": "안내인",
  "logline": "차갑게 거절해 놓고 결국 길을 알아봐 주는 안내인",
  "keywords": [
   "냉소",
   "치밀함",
   "속정"
  ],
  "signature": "고개만 돌려 한 번 훑어본다",
  "episodes": [
   "몰래 적어 둔 약도가 들통난다",
   "비 오는 날 우산을 '남는 것'이라며 건넨다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "daon",
  "name": "다온",
  "image": "/characters/daon.webp",
  "group": "사람 캐릭터",
  "concept": "키 눈금을 아끼는 사람",
  "logline": "힘자랑보다 벽에 그은 키 눈금을 소중히 여기는 사람",
  "keywords": [
   "소탈함",
   "다정함",
   "허세 조금"
  ],
  "signature": "벽 곁에 서서 시선을 높이 둔다",
  "episodes": [
   "무거운 것은 쉽게 들고 병뚜껑에 진다",
   "아이가 그은 눈금을 지우지 못하고 남긴다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "niol",
  "name": "니올",
  "image": "/characters/niol.webp",
  "group": "동물 친구들",
  "concept": "물총새",
  "logline": "한 번의 기회를 위해 부리 각도부터 재는 물총새",
  "keywords": [
   "정확함",
   "자부심",
   "조급함 억누르기"
  ],
  "signature": "긴 부리를 살짝 아래로 겨눈다",
  "episodes": [
   "물에 비친 자기 모습에 먼저 인사한다",
   "완벽한 각도를 재다 잎이 먼저 떠내려간다"
  ],
  "featured": false,
  "focus": "50% 30%",
  "wide": false
 },
 {
  "slug": "kariet",
  "name": "카리엣",
  "image": "/characters/kariet.webp",
  "group": "사물·로봇·식물",
  "concept": "걸어 다니는 서랍 로봇",
  "logline": "뭐든 서랍에 넣어 두어야 안심하는 걸어 다니는 보관함",
  "keywords": [
   "꼼꼼함",
   "수집벽",
   "고지식함"
  ],
  "signature": "서랍 한 칸을 천천히 열었다 닫는다",
  "episodes": [
   "넣을 것이 너무 많아 서랍이 안 닫힌다",
   "중요한 기록이 나뭇잎 한 장이었음을 확인한다"
  ],
  "featured": false,
  "focus": "50% 62%",
  "wide": false
 },
 {
  "slug": "feran",
  "name": "페르안",
  "image": "/characters/feran.webp",
  "group": "동물 친구들",
  "concept": "여우 신사",
  "logline": "예의를 갖춰 흥정하지만 꼬리가 속마음을 흘리는 여우",
  "keywords": [
   "능청",
   "정중함",
   "계산 빠름"
  ],
  "signature": "조끼 차림으로 곧게 선 채 꼬리만 흔든다",
  "episodes": [
   "좋은 거래에 신난 꼬리를 감추려 애쓴다",
   "잃어버린 단추 하나 때문에 중요한 약속을 미룬다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "onu",
  "name": "오누",
  "image": "/characters/onu.webp",
  "group": "동물 친구들",
  "concept": "천 인형 같은 문어",
  "logline": "바닥에 납작 붙어 누가 쓰다듬어 주길 기다리는 천 인형 같은 문어",
  "keywords": [
   "포근함",
   "말수 적음",
   "응석"
  ],
  "signature": "팔을 사방으로 펴고 납작하게 가라앉는다",
  "episodes": [
   "떨어진 실밥을 제 것인 줄 알고 챙긴다",
   "모두 일어선 날에도 방석처럼 남아 있다"
  ],
  "featured": false,
  "focus": "50% 58%",
  "wide": false
 },
 {
  "slug": "silvek",
  "name": "실베크",
  "image": "/characters/silvek.webp",
  "group": "사물·로봇·식물",
  "concept": "걸어 다니는 문틀",
  "logline": "지나가는 이를 통과시키는 게 즐거운 걸어 다니는 문틀",
  "keywords": [
   "친절",
   "참견",
   "진지함"
  ],
  "signature": "위쪽 눈을 뜨고 뿌리 발을 딛고 선다",
  "episodes": [
   "문틀 너비보다 큰 손님 앞에서 난감해한다",
   "바람만 지나가는데도 인사를 빼먹지 않는다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "ugan",
  "name": "우간",
  "image": "/characters/ugan.webp",
  "group": "동물 친구들",
  "concept": "이구아나",
  "logline": "움직이지 않는 것으로 모든 협상에서 이기는 이구아나",
  "keywords": [
   "무뚝뚝함",
   "끈기",
   "은근한 유머"
  ],
  "signature": "머리를 천천히 위아래로 한 번 끄덕인다",
  "episodes": [
   "석상 흉내를 내다 진짜 석상으로 오해받는다",
   "맛있는 잎 앞에서만 빨라진다"
  ],
  "featured": false,
  "focus": "50% 53%",
  "wide": false
 },
 {
  "slug": "selru",
  "name": "셀루",
  "image": "/characters/selru.webp",
  "group": "동물 친구들",
  "concept": "왕관앵무",
  "logline": "무슨 일이든 한참 생각한 뒤에야 한 걸음 떼는 왕관앵무",
  "keywords": [
   "신중함",
   "점잖음",
   "고집"
  ],
  "signature": "옆모습으로 서서 눈만 먼저 향한다",
  "episodes": [
   "새 횃대를 오래 살핀 끝에 원래 자리에 남는다",
   "친구의 흉내를 한 박자 늦게 낸다"
  ],
  "featured": false,
  "focus": "50% 42%",
  "wide": false
 },
 {
  "slug": "isola",
  "name": "이솔라",
  "image": "/characters/isola.webp",
  "group": "사람 캐릭터",
  "concept": "답장을 품고 사는 사람",
  "logline": "보내지 못한 답장을 오래 품고 사는 조용한 사람",
  "keywords": [
   "섬세함",
   "망설임",
   "진심"
  ],
  "signature": "손을 내리고 서서 잠시 아래를 본다",
  "episodes": [
   "답장을 쓰려다 첫 글자에서 멈춘다",
   "오래된 친구와 같은 색 옷을 입고 마주친다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "bohin",
  "name": "보힌",
  "image": "/characters/bohin.webp",
  "group": "동물 친구들",
  "concept": "보더콜리",
  "logline": "흩어진 것은 모두 제자리에 모아야 쉬는 보더콜리",
  "keywords": [
   "집중력",
   "책임감",
   "참견"
  ],
  "signature": "귀를 세우고 한곳을 뚫어지게 본다",
  "episodes": [
   "굴러간 공들을 색끼리 모으려 한다",
   "아무도 안 흩어져 할 일이 없자 안절부절못한다"
  ],
  "featured": false,
  "focus": "50% 42%",
  "wide": false
 },
 {
  "slug": "odam",
  "name": "오담",
  "image": "/characters/odam.webp",
  "group": "사람 캐릭터",
  "concept": "작은 것을 줍는 사람",
  "logline": "떨어진 작은 것을 그냥 지나치지 못하는 사람",
  "keywords": [
   "세심함",
   "고지식함",
   "온정"
  ],
  "signature": "허리를 숙여 낮은 곳을 들여다본다",
  "episodes": [
   "주운 단추의 주인을 하루 종일 찾는다",
   "자기가 흘린 안경은 못 찾는다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "monil",
  "name": "모닐",
  "image": "/characters/monil.webp",
  "group": "동물 친구들",
  "concept": "잎 위의 개구리",
  "logline": "잎 한 장을 배 삼아 때가 올 때까지 가만히 기다리는 개구리",
  "keywords": [
   "인내",
   "과묵함",
   "침착"
  ],
  "signature": "잎 위에서 앞발을 모으고 눈만 움직인다",
  "episodes": [
   "빗방울이 잎에 모이기를 기다려 한 모금 마신다",
   "잎이 천천히 돌아도 자세를 바꾸지 않는다"
  ],
  "featured": false,
  "focus": "50% 47%",
  "wide": false
 },
 {
  "slug": "venor",
  "name": "베노르",
  "image": "/characters/venor.webp",
  "group": "사물·로봇·식물",
  "concept": "네발 바위 생물",
  "logline": "너무 오래 서 있어 바위로 오해받는 네발 생물",
  "keywords": [
   "묵직함",
   "온순함",
   "잠이 많음"
  ],
  "signature": "등의 봉우리를 낮추며 천천히 숨을 쉰다",
  "episodes": [
   "등 위에 누가 돗자리를 펴자 일어날지 고민한다",
   "한 걸음 옮기는 데 하루를 정한다"
  ],
  "featured": false,
  "focus": "50% 44%",
  "wide": false
 },
 {
  "slug": "orve",
  "name": "오르베",
  "image": "/characters/orve.webp",
  "group": "사물·로봇·식물",
  "concept": "나무 그루터기 문지기",
  "logline": "아무도 안 오는 문 앞을 오늘도 지키는 그루터기 문지기",
  "keywords": [
   "우직함",
   "느림",
   "외로움"
  ],
  "signature": "갈라진 뿌리 다리를 땅에 붙이고 가만히 선다",
  "episodes": [
   "손님 대신 낙엽에게 통행 허가를 낸다",
   "옹이 눈에 앉은 벌레 때문에 근엄함이 흔들린다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "noktera",
  "name": "녹테라",
  "image": "/characters/noktera.webp",
  "group": "동물 친구들",
  "concept": "심해 가오리",
  "logline": "깊은 바다의 밤을 덮어 주듯 조용히 지나는 가오리형 생물",
  "keywords": [
   "고요함",
   "포용",
   "신비"
  ],
  "signature": "넓은 날개 끝을 천천히 물결친다",
  "episodes": [
   "작은 빛 알갱이를 날개 아래로 지나가게 해 준다",
   "위에서 떨어진 낯선 물건을 한 바퀴 돌며 살핀다"
  ],
  "featured": false,
  "focus": "50% 30%",
  "wide": false
 },
 {
  "slug": "poan",
  "name": "포안",
  "image": "/characters/poan.webp",
  "group": "동물 친구들",
  "concept": "퍼핀",
  "logline": "큰 부리만큼 큰 책임감으로 배달을 자처하는 퍼핀",
  "keywords": [
   "성실함",
   "허둥댐",
   "명랑함"
  ],
  "signature": "부리를 치켜들고 몸을 좌우로 갸우뚱한다",
  "episodes": [
   "부리에 문 것이 너무 많아 하나를 놓친다",
   "배달할 곳을 잊지 않으려 계속 같은 방향을 본다"
  ],
  "featured": false,
  "focus": "50% 12%",
  "wide": false
 },
 {
  "slug": "pumbi",
  "name": "품비",
  "image": "/characters/pumbi.webp",
  "group": "동물 친구들",
  "concept": "털 많은 펭귄",
  "logline": "눈덩이를 굴리다 보면 어느새 자기보다 큰 것을 만들어 버리는 펭귄",
  "keywords": [
   "천진함",
   "욕심 많음",
   "끈기"
  ],
  "signature": "눈덩이를 배로 밀고 나서 뿌듯하게 날개를 턴다",
  "episodes": [
   "눈덩이가 너무 커져서 그 뒤에 숨은 셈이 된다",
   "제일 동그란 눈을 골라 소중히 굴려 오다 녹아 작아진 것을 발견한다"
  ],
  "featured": false,
  "focus": "50% 20%",
  "wide": false
 },
 {
  "slug": "oreumi",
  "name": "오르미",
  "image": "/characters/oreumi.webp",
  "group": "동물 친구들",
  "concept": "해마",
  "logline": "작은 파도에도 눈이 커지는, 마음 여린 해마",
  "keywords": [
   "다정함",
   "겁",
   "상상력"
  ],
  "signature": "말린 꼬리를 꼭 감고 눈을 크게 뜬다",
  "episodes": [
   "빛줄기를 잡아 보려고 살며시 다가간다",
   "놀란 뒤 꼬리를 풀기까지 오래 걸린다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "ramo",
  "name": "라모",
  "image": "/characters/ramo.webp",
  "group": "동물 친구들",
  "concept": "아홀로틀",
  "logline": "붉은 아가미를 펼치며 속마음을 숨기지 못하는 아홀로틀",
  "keywords": [
   "솔직함",
   "호기심",
   "쾌활함"
  ],
  "signature": "기쁠 때 아가미 가지를 활짝 편다",
  "episodes": [
   "감추고 싶은 비밀이 아가미 때문에 들통난다",
   "떠다니는 거품 하나를 친구로 삼는다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "nuri",
  "name": "누리",
  "image": "/characters/nuri.webp",
  "group": "동물 친구들",
  "concept": "왕관앵무",
  "logline": "볏이 먼저 말해 버리는 수다스러운 왕관앵무",
  "keywords": [
   "사교성",
   "호들갑",
   "흥이 많음"
  ],
  "signature": "볏을 확 세우고 고개를 갸웃한다",
  "episodes": [
   "처음 본 물건에게 인사를 건넨다",
   "아무도 안 봐 주자 볏을 더 높이 세운다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "pori",
  "name": "포리",
  "image": "/characters/pori.webp",
  "group": "동물 친구들",
  "concept": "참새",
  "logline": "작은 홈 하나도 폴짝 뛰기 전에 세 번 마음먹는 참새",
  "keywords": [
   "씩씩함",
   "부지런함",
   "소심함"
  ],
  "signature": "몸을 동그랗게 웅크렸다가 편다",
  "episodes": [
   "큰 빵 부스러기를 조금씩 옮긴다",
   "점프에 성공한 척 옆으로 걸어 돌아간다"
  ],
  "featured": false,
  "focus": "50% 53%",
  "wide": false
 },
 {
  "slug": "tumo",
  "name": "투모",
  "image": "/characters/tumo.webp",
  "group": "사물·로봇·식물",
  "concept": "U자 자석",
  "logline": "좋아하는 것에는 저절로 끌려가 버리는 U자 자석",
  "keywords": [
   "솔직함",
   "달라붙기",
   "덜렁댐"
  ],
  "signature": "두 다리를 벌린 채 몸을 앞으로 기울인다",
  "episodes": [
   "클립이 달라붙어 뜻밖의 수염이 생긴다",
   "나무 블록은 끌리지 않아 서운해한다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "panu",
  "name": "파누",
  "image": "/characters/panu.webp",
  "group": "동물 친구들",
  "concept": "펭귄",
  "logline": "어디서든 납작 엎드리는 것이 가장 좋은 자리라고 믿는 펭귄",
  "keywords": [
   "느긋함",
   "태평함",
   "의외의 결단력"
  ],
  "signature": "서 있다가 배를 깔고 스르르 엎드린다",
  "episodes": [
   "모두 서서 기다릴 때 혼자 엎드려 순서를 놓친다",
   "따뜻해진 바닥을 떠나 시원한 자리를 찾아 배로 조금씩 옮겨 간다"
  ],
  "featured": false,
  "focus": "50% 30%",
  "wide": false
 },
 {
  "slug": "morin",
  "name": "모린",
  "image": "/characters/morin.webp",
  "group": "동물 친구들",
  "concept": "브리티시숏헤어",
  "logline": "자기가 앉은 자리가 곧 자기 땅이라고 여기는 점잖은 고양이",
  "keywords": [
   "의젓함",
   "고집",
   "은근한 다정함"
  ],
  "signature": "꼬리를 발 앞으로 감고 꼼짝 않고 앉는다",
  "episodes": [
   "상자 안에 먼저 온 물건을 밀어내지 않고 옆에 끼어 앉는다",
   "모른 척하다가 친구 자리를 조금 비워 준다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "romi",
  "name": "로미",
  "image": "/characters/romi.webp",
  "group": "동물 친구들",
  "concept": "플라밍고",
  "logline": "한 발 서기 기록을 매일 조금씩 늘리는 플라밍고",
  "keywords": [
   "자신감",
   "승부욕",
   "유쾌함"
  ],
  "signature": "한 발을 접고 목을 S자로 세운다",
  "episodes": [
   "흔들리면서도 안 흔들린 척한다",
   "친구에게 균형 잡기를 가르치다 먼저 발을 내린다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "edra",
  "name": "에드라",
  "image": "/characters/edra.webp",
  "group": "사람 캐릭터",
  "concept": "현장 해결사",
  "logline": "뜨거운 다툼을 차갑게 식히는 현장 해결사",
  "keywords": [
   "냉정함",
   "책임감",
   "뒤늦은 다정함"
  ],
  "signature": "장갑 낀 손을 펴고 손바닥을 확인한다",
  "episodes": [
   "녹는 것을 지키려 임시 냉장고 노릇을 한다",
   "따뜻한 차를 자꾸 식혀 버려 곤란해한다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "jjikkong",
  "name": "찍콩",
  "image": "/characters/jjikkong.webp",
  "group": "사물·로봇·식물",
  "concept": "육각 도장",
  "logline": "한 번 찍기 전에 온 마음을 다해 결심하는 육각 도장",
  "keywords": [
   "단호함",
   "긴장",
   "뿌듯함"
  ],
  "signature": "몸 전체로 살짝 들렸다가 쿵 내려앉는다",
  "episodes": [
   "비뚤게 찍은 자국을 작품이라 우긴다",
   "칭찬 도장이 필요한 친구를 기다린다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "ttogak",
  "name": "또각",
  "image": "/characters/ttogak.webp",
  "group": "사물·로봇·식물",
  "concept": "문받침 쐐기",
  "logline": "남이 편히 드나들도록 문 아래서 버티는 작은 쐐기",
  "keywords": [
   "희생",
   "끈기",
   "무던함"
  ],
  "signature": "바닥을 따라 조금 미끄러져 틈에 꼭 낀다",
  "episodes": [
   "아무도 고마워하지 않아도 문을 지킨다",
   "너무 꼭 끼어 혼자 못 빠져나온다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "poko",
  "name": "포코",
  "image": "/characters/poko.webp",
  "group": "동물 친구들",
  "concept": "거북",
  "logline": "서두르는 법을 몰라도 약속에는 꼭 나타나는 거북",
  "keywords": [
   "느긋함",
   "믿음직함",
   "꾸준함"
  ],
  "signature": "목을 천천히 길게 내민다",
  "episodes": [
   "전날 출발해 가장 먼저 도착한다",
   "등에 내려앉은 잎을 손님처럼 모시고 간다"
  ],
  "featured": false,
  "focus": "100% 50%",
  "wide": true
 },
 {
  "slug": "chamo",
  "name": "차모",
  "image": "/characters/chamo.webp",
  "group": "동물 친구들",
  "concept": "카멜레온",
  "logline": "눈에 띄지 않는 것이 특기인데 가끔은 알아봐 주길 바라는 카멜레온",
  "keywords": [
   "조용한 재치",
   "끈기",
   "외로움"
  ],
  "signature": "두 눈을 천천히 따로 움직인다",
  "episodes": [
   "숨바꼭질에서 너무 잘 숨어 잊힌다",
   "말린 꼬리 안에 작은 꽃잎을 간직한다"
  ],
  "featured": false,
  "focus": "50% 54%",
  "wide": false
 },
 {
  "slug": "hanir",
  "name": "하니르",
  "image": "/characters/hanir.webp",
  "group": "사람 캐릭터",
  "concept": "구조대원",
  "logline": "밧줄 매듭부터 확인하고 누구보다 먼저 손을 내미는 구조대원",
  "keywords": [
   "용감함",
   "실용적",
   "든든함"
  ],
  "signature": "붉은 밧줄을 당겨 매듭을 점검한다",
  "episodes": [
   "높은 곳의 연을 안전 절차대로 구해 준다",
   "쉬는 날에도 눈에 보이는 매듭을 고쳐 맨다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "posol",
  "name": "포솔",
  "image": "/characters/posol.webp",
  "group": "동물 친구들",
  "concept": "토끼",
  "logline": "귀가 먼저 알아듣고 몸은 뒤늦게 결정하는 토끼",
  "keywords": [
   "민감함",
   "재빠름",
   "걱정 많음"
  ],
  "signature": "한쪽 귀를 먼저 세운다",
  "episodes": [
   "바스락 소리의 정체가 낙엽임을 확인한다",
   "귀를 접고 쉬려는데 자꾸 소리가 난다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "koru",
  "name": "코루",
  "image": "/characters/koru.webp",
  "group": "동물 친구들",
  "concept": "코기",
  "logline": "짧은 다리로 뭐든 제일 먼저 도착하고 싶은 코기",
  "keywords": [
   "활발함",
   "성실함",
   "성급함"
  ],
  "signature": "귀를 쫑긋 세우고 앞을 본다",
  "episodes": [
   "너무 일찍 도착해 혼자 기다린다",
   "큰 물건을 옮기겠다고 나섰다가 작은 것부터 시작한다"
  ],
  "featured": false,
  "focus": "15% 50%",
  "wide": true
 },
 {
  "slug": "semi",
  "name": "세미",
  "image": "/characters/semi.webp",
  "group": "동물 친구들",
  "concept": "샴고양이",
  "logline": "할 말이 많아 꼬리부터 물음표가 되는 고양이",
  "keywords": [
   "새침함",
   "참견",
   "영리함"
  ],
  "signature": "꼬리를 갈고리 모양으로 세우고 고개를 기울인다",
  "episodes": [
   "친구가 놓은 물건의 위치를 굳이 고쳐 놓는다",
   "관심 없는 척하면서 제일 가까이 와 있다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "teumbi",
  "name": "틈비",
  "image": "/characters/teumbi.webp",
  "group": "동물 친구들",
  "concept": "나방",
  "logline": "밝은 곳보다 어스름한 틈에서 마음이 편한 복슬 나방",
  "keywords": [
   "조용함",
   "섬세함",
   "수줍음"
  ],
  "signature": "깃털 더듬이를 천천히 세운다",
  "episodes": [
   "작은 빛이 켜지자 다가갈지 망설인다",
   "날개 무늬를 낙엽 옆에 맞춰 숨바꼭질을 한다"
  ],
  "featured": false,
  "focus": "20% 50%",
  "wide": true
 },
 {
  "slug": "mihena",
  "name": "미헤나",
  "image": "/characters/mihena.webp",
  "group": "사람 캐릭터",
  "concept": "잠수부",
  "logline": "바닷속에 남은 물건의 사연을 조용히 모으는 잠수부",
  "keywords": [
   "침착",
   "호기심",
   "존중"
  ],
  "signature": "물속에 떠서 한 손을 가만히 내민다",
  "episodes": [
   "녹슨 열쇠에 맞는 문을 상상한다",
   "길 막힌 작은 생물을 위해 돌 하나를 옮긴다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "miresha",
  "name": "미레샤",
  "image": "/characters/miresha.webp",
  "group": "사람 캐릭터",
  "concept": "기록 연구자",
  "logline": "답을 알면서도 한 번 더 확인하는 기록 연구자",
  "keywords": [
   "분석적",
   "꼼꼼함",
   "잔소리"
  ],
  "signature": "손가락을 세워 떠 있는 표식을 짚는다",
  "episodes": [
   "한 칸 어긋난 책 때문에 잠을 못 이룬다",
   "풀지 못한 기호가 아이의 낙서였음을 안다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "nezia",
  "name": "네즈아",
  "image": "/characters/nezia.webp",
  "group": "사람 캐릭터",
  "concept": "밤의 기사",
  "logline": "무서워 보이지만 꺼지는 등불을 그냥 못 지나치는 밤의 기사",
  "keywords": [
   "과묵함",
   "의리",
   "서툰 다정함"
  ],
  "signature": "망토 자락을 한 손으로 여민다",
  "episodes": [
   "겁먹은 이를 위해 멀찍이 앞서 걸어 준다",
   "아무도 모르게 광장의 촛불을 다시 켠다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "vera",
  "name": "베르아",
  "image": "/characters/vera.webp",
  "group": "사람 캐릭터",
  "concept": "대련 교관",
  "logline": "이기는 법보다 멈출 때를 아는 노련한 대련 교관",
  "keywords": [
   "절제",
   "직설",
   "인내"
  ],
  "signature": "주먹을 쥐었다가 천천히 편다",
  "episodes": [
   "제자의 첫 성공에 무표정을 유지하려 애쓴다",
   "매듭 묶기에서만은 번번이 진다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "gomi",
  "name": "고미",
  "image": "/characters/gomi.webp",
  "group": "동물 친구들",
  "concept": "닥스훈트",
  "logline": "낮은 눈높이에서 세상의 틈새를 모조리 확인하는 닥스훈트",
  "keywords": [
   "호기심",
   "붙임성",
   "떼쓰기"
  ],
  "signature": "긴 몸을 낮추고 올려다보며 꼬리를 편다",
  "episodes": [
   "소파 밑에 들어간 공을 끝까지 기다린다",
   "긴 몸이 상자에 다 들어가는지 재 본다"
  ],
  "featured": false,
  "focus": "100% 50%",
  "wide": true
 },
 {
  "slug": "esabel",
  "name": "에사벨",
  "image": "/characters/esabel.webp",
  "group": "사람 캐릭터",
  "concept": "귀족",
  "logline": "격식을 지키느라 진심을 전할 때를 자꾸 놓치는 귀족",
  "keywords": [
   "품위",
   "자존심",
   "배려"
  ],
  "signature": "어깨띠를 손끝으로 바로잡는다",
  "episodes": [
   "초대장을 너무 오래 다듬다 날짜가 지난다",
   "흘린 차를 우아하게 수습한다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "zarena",
  "name": "자레나",
  "image": "/characters/zarena.webp",
  "group": "사람 캐릭터",
  "concept": "잠입 요원",
  "logline": "흔적을 남기지 않지만 고맙다는 쪽지만은 남기는 요원",
  "keywords": [
   "은밀함",
   "기민함",
   "예의"
  ],
  "signature": "몸은 두고 눈만 좌우로 확인한다",
  "episodes": [
   "몰래 돌려놓은 물건이 더 큰 소동을 만든다",
   "깜짝 선물을 숨기는 임무가 제일 어렵다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "dumi",
  "name": "둠이",
  "image": "/characters/dumi.webp",
  "group": "동물 친구들",
  "concept": "개구리",
  "logline": "배를 부풀려 잘난 척하다가 작은 일에도 금세 놀라는 개구리",
  "keywords": [
   "허세",
   "명랑함",
   "겁"
  ],
  "signature": "목 아래를 크게 부풀리고 턱을 든다",
  "episodes": [
   "당당하게 노래하려는 순간 딸꾹질이 난다",
   "작은 벌레 앞에서 위엄을 지키려 애쓴다"
  ],
  "featured": false,
  "focus": "50% 50%",
  "wide": true
 },
 {
  "slug": "iskan",
  "name": "이스칸",
  "image": "/characters/iskan.webp",
  "group": "사람 캐릭터",
  "concept": "안드로이드",
  "logline": "'괜찮아요'의 뜻을 하나씩 배워 가는 안드로이드",
  "keywords": [
   "논리적",
   "순진함",
   "성실함"
  ],
  "signature": "거의 움직이지 않고 손만 가슴 앞에 둔다",
  "episodes": [
   "농담을 진지하게 분석한다",
   "가만히 서 있기 대회에서 뜻밖의 영웅이 된다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "raviren",
  "name": "라비렌",
  "image": "/characters/raviren.webp",
  "group": "사람 캐릭터",
  "concept": "동네 히어로",
  "logline": "거창한 임무보다 동네 고장 난 것부터 고치는 히어로",
  "keywords": [
   "활달함",
   "현실감",
   "오지랖"
  ],
  "signature": "허리띠를 잡고 어깨를 편다",
  "episodes": [
   "영웅 자세를 취하다 장바구니를 부탁받는다",
   "막힌 문 하나를 열고 큰일처럼 뿌듯해한다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 },
 {
  "slug": "lethran",
  "name": "렛란",
  "image": "/characters/lethran.webp",
  "group": "사람 캐릭터",
  "concept": "예법 선생",
  "logline": "모든 것을 수평으로 맞춰야 직성이 풀리는 예법 선생",
  "keywords": [
   "엄격함",
   "정확함",
   "의외의 허당"
  ],
  "signature": "손바닥을 아래로 펴 허리 높이를 잰다",
  "episodes": [
   "비뚤어진 액자와 혼자 대결한다",
   "완벽한 인사를 가르치다 자기 발에 걸린다"
  ],
  "featured": false,
  "focus": "50% 0%",
  "wide": false
 }
];
