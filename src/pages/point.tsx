import React from 'react';
import Header from '../components/common/Header';
import BackButton from '../components/common/BackButton';
import styled from 'styled-components';
import { Container as BaseContainer } from '../styles/CommonStyles';
import NavigationBar from '../components/NavigationBar';

const Container = styled(BaseContainer)`
  background-color: #f5f7fb;
  font-family: 'Pretendard', sans-serif;
  color: #222;
`;

const Wrap = styled.div`
  max-width: 680px;
  margin: 0 auto;
  background: white;
  padding: 2.4rem;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
`;

const Emoji = styled.div`
  font-size: 2.4rem;
  text-align: center;
  margin-bottom: 1rem;
`;

const Title = styled.h1`
  font-size: 1.25rem;
  margin-bottom: 0.6rem;
  text-align: center;
`;

const Description = styled.p`
  font-size: 0.95rem;
  color: #555;
  line-height: 1.6;
  margin-bottom: 2rem;
  text-align: center;
`;

const InfoList = styled.div`
  background: #f0f3ff;
  padding: 1.4rem;
  border-radius: 12px;
  font-size: 0.9rem;
  line-height: 1.6;
  color: #444;
  margin-bottom: 2rem;
  
  strong {
    color: #4455aa;
  }
`;

const Notice = styled.p`
  font-size: 0.85rem;
  color: #999;
  text-align: center;
  margin-top: 1rem;
`;

const PointPage: React.FC = () => {
  return (
    <>
      <Header title="포인트(코인)" />
      <BackButton />
      <Container>
        <Wrap>
          <Emoji>🪙</Emoji>
          <Title>리코인은 곧 시작할 리커넥트 <br/>보상 시스템입니다</Title>
          <Description>
            나 자신을 케어하고, 관계 회복을 위해 <br/>
            노력한 사용자에게 또 하나의 가치를 <br/>
            부여하고자 합니다.
          </Description>
          
          <InfoList>
            📌 <strong>리코인은 무엇인가요?</strong><br/>
            감정기록, 챌린지달성, 커뮤니티 활동 등 정서적 활동을<br/>
            지속적으로 이어온 사용자에게 발행되는 코인형 리워드입니다<br/><br/>
            
            🧩 <strong>앞으로 어떻게 사용할 수 있나요?</strong><br/>
            - 리커넥트에 앱 결제 시 사용 <br/>
            - 리코인 전용 기능 잠금 해제<br/>
            - 제휴처에서 포인트로로 사용<br/>
            
          </InfoList>
          
          <Notice>
            ※ 리코인 기능은 현재 준비 중이며,<br/>
            곧 업데이트를 통해 오픈 예정입니다.
          </Notice>
        </Wrap>
      </Container>
      <NavigationBar />
    </>
  );
};

export default PointPage;