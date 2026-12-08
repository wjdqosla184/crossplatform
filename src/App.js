import React, { useState } from 'react';
import { Alert } from 'react-native';
import styled from 'styled-components/native';
import Header from './components/Header';
import Board from './components/Board';
import Answer from './components/Answer';

const ANIMALS = ['사자', '호랑이', '기린', '토끼', '강아지', '고양이', '코끼리', '펭귄'];
const OTHERS = ['개나리', '사과', '철쭉', '코스모스', '키위', '장미', '바나나', '민들레'];

const Quiz = styled.SafeAreaView`
  flex: 1;
  background-color: #ffffff;
  padding: 15px;
`;

// 랜덤 단어 8개(동물 4개 + 식물 4개)를 생성하는 함수
const makeQuiz = () => {
  const mixedAnimals = ANIMALS.sort(() => Math.random() - 0.5);
  const pickedAnimals = mixedAnimals.slice(0, 4);

  const mixedOthers = OTHERS.sort(() => Math.random() - 0.5);
  const pickedOthers = mixedOthers.slice(0, 4);

  const totalList = pickedAnimals.concat(pickedOthers);
  const shuffledList = totalList.sort(() => Math.random() - 0.5);

  const result = shuffledList.map((word, index) => {
    return {
      id: index,
      text: word,
      isAnimal: ANIMALS.includes(word),
    };
  });

  return result;
};

const App = ({ onPrev, onNext, onAnswer }) => {
  const [words, setWords] = useState(makeQuiz);
  const [inputText, setInputText] = useState('');

  // 사용자가 입력창에 글자를 적을 때마다 정답 여부를 조용히 판단해서 부모(onAnswer)에게 전달
  const _handleChangeText = text => {
    setInputText(text);

    // 1. 현재 화면에 출제된 정답 동물 4개 목록만 뽑아내기
    const answerAnimals = words
      .filter(item => item.isAnimal === true)
      .map(item => item.text);

    // 2. 사용자가 입력한 글자를 쉼표(,) 또는 띄어쓰기 기준으로 잘라서 배열로 만들기
    const userAnswers = text
      .split(/[\s,]+/)
      .filter(word => word !== '');

    // 3. 중복 제거 후 4개를 입력했고, 4개 모두 현재 화면의 동물과 일치하는지 확인
    const uniqueAnswers = Array.from(new Set(userAnswers));
    const isCorrect =
      uniqueAnswers.length === 4 &&
      uniqueAnswers.every(word => answerAnimals.includes(word));

    // 4. 화면에는 아무 표시도 안 하고 마지막 채점 화면으로 true 또는 false만 전달
    if (onAnswer) {
      onAnswer(isCorrect);
    }
  };

  // Prev 버튼: 이전 팀원 화면으로 이동
  const _handlePrev = () => {
    if (onPrev) {
      onPrev();
    } else {
      Alert.alert('화면 이동', '이전 팀원의 문제 화면으로 이동합니다.');
    }
  };

  // Next 버튼: 다음 팀원 화면으로 이동
  const _handleNext = () => {
    if (onNext) {
      onNext();
    } else {
      Alert.alert('화면 이동', '다음 팀원의 문제 화면으로 이동합니다.');
    }
  };

  // Restart 버튼: 문제 새로 랜덤 출제 및 입력창 초기화
  const _handleRestart = () => {
    setWords(makeQuiz());
    setInputText('');
    if (onAnswer) {
      onAnswer(false);
    }
  };

  return (
    <Quiz>
      <Header />
      <Board words={words} />
      <Answer
        inputText={inputText}
        onChangeText={_handleChangeText}
        onPrev={_handlePrev}
        onNext={_handleNext}
        onRestart={_handleRestart}
      />
    </Quiz>
  );
};

export default App;