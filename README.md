## 🦁 동물 찾기 퀴즈 (Animal Quiz)

8개의 제시어(동물 4개 + 식물/과일 4개) 중 동물을 찾아 입력하는 React Native 퀴즈 컴포넌트입니다.

### 📁 폴더 및 파일 구조
```text
src/
 ┗ animalQuiz/
    ┣ components/
    ┃ ┣ Header.js      # 상단 문제 안내 문구 영역
    ┃ ┣ Board.js       # 8개 단어 출력 영역 (3-3-2 고정 그리드 배치)
    ┃ ┗ Answer.js      # 정답 입력창 및 이동/초기화 버튼 영역
    ┗ AnimalQuiz.js    # 퀴즈 상태 관리 및 정답 판별 메인 컴포넌트
