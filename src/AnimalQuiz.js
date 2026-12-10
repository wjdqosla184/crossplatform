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

const makeQuiz = () => {
  const mixedAnimals = [...ANIMALS].sort(() => Math.random() - 0.5);
  const pickedAnimals = mixedAnimals.slice(0, 4);

  const mixedOthers = [...OTHERS].sort(() => Math.random() - 0.5);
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

const AnimalQuiz = ({ onPrev, onNext, onAnswer }) => {
  const [words, setWords] = useState(makeQuiz);
  const [inputText, setInputText] = useState('');

  const _handleChangeText = text => {
    setInputText(text);

    const answerAnimals = words
      .filter(item => item.isAnimal === true)
      .map(item => item.text);

    const userAnswers = text
      .split(/[\s,]+/)
      .filter(word => word !== '');

    const uniqueAnswers = Array.from(new Set(userAnswers));
    const isCorrect =
      uniqueAnswers.length === 4 &&
      uniqueAnswers.every(word => answerAnimals.includes(word));

    if (onAnswer) {
      onAnswer(isCorrect);
    }
  };

  const _handlePrev = () => {
    if (onPrev) {
      onPrev();
    } else {
      Alert.alert('화면 이동', '이전 팀원의 문제 화면으로 이동합니다.');
    }
  };

  const _handleNext = () => {
    if (onNext) {
      onNext();
    } else {
      Alert.alert('화면 이동', '다음 팀원의 문제 화면으로 이동합니다.');
    }
  };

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

export default AnimalQuiz;
