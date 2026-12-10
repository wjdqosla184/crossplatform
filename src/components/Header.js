import React from 'react';
import styled from 'styled-components/native';

const HeaderContainer = styled.View`
  width: 100%;
  background-color: #c5e0b4;
  padding: 15px;
  align-items: center;
  margin-bottom: 10px;
`;

const Instruction = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #000000;
`;

const Header = () => {
  return (
    <HeaderContainer>
      <Instruction>아래 글자들 중 동물을 4개 찾아보세요.</Instruction>
    </HeaderContainer>
  );
};

export default Header;
