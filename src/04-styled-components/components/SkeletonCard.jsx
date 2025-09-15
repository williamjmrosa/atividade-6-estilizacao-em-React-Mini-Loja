import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
`;

const SkeletonBase = styled.div`
  background-color: ${({ theme }) => theme.text}26; /* Cor do texto com 15% de opacidade */
  border-radius: 8px;
  animation: ${pulse} 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
`;

const CardWrapper = styled.div`
  background-color: ${({ theme }) => theme.cardBg};
  border-radius: 12px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadow};
`;

const SkeletonImage = styled(SkeletonBase)`
  aspect-ratio: 1 / 1;
`;

const InfoWrapper = styled.div`
  padding: 20px;
`;

const SkeletonTitle = styled(SkeletonBase)`
  height: 1.1rem;
  width: 80%;
  margin-bottom: 10px;
`;

const SkeletonDescription = styled(SkeletonBase)`
  height: 3em;
  width: 100%;
  margin-bottom: 16px;
`;

const SkeletonPrice = styled(SkeletonBase)`
  height: 1.5rem;
  width: 40%;
  margin-bottom: 20px;
`;

const SkeletonButton = styled(SkeletonBase)`
  height: 45px;
  width: 100%;
`;


export default function SkeletonCard() {
    return (
        <CardWrapper>
            <SkeletonImage />
            <InfoWrapper>
                <SkeletonTitle />
                <SkeletonDescription />
                <SkeletonPrice />
                <SkeletonButton />
            </InfoWrapper>
        </CardWrapper>
    );
}