import React from 'react';
import styled from 'styled-components/native';
const BoardContainer = styled.View`

  flex: 1;
  width: 100%;
  border-width: 1px;
  border-color: #000000;
  margin-bottom: 10px;
  padding: 20px;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-around;
  align-content: space-around;
`;

const WordBox = styled.View`
  width: 30%;
  align-items: center;
  margin-vertical: 15px;
`;

const Word = styled.Text`
  font-size: 24px;
  color: #000000;
`;

const Board = ({ words }) => {
  return (
    <BoardContainer>
      {words.map(item => (
        <WordBox key={item.id}>
          <Word>{item.text}</Word>
        </WordBox>
      ))}
    </BoardContainer>
  );
};

export default Board;
