import styled from 'styled-components';
import { secondaryFontStyle } from '../../styles/shared/text';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  margin-right: -10px;

  ${({ theme }) => theme.breakpoints.small`
    margin-left: -10px;
  `};
`;

export const Link = styled.a`
  ${secondaryFontStyle};
  padding: 0 10px;
  display: inline-block;
  vertical-align: middle;
  width: 41px;
  height: 21px;
  line-height: 24px;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }

  &:nth-of-type(2) {
    width: 31px;
    height: 24px;
  }

  &:hover {
    color: ${({ theme }) => theme.text};
    
    svg path,
    svg g {
      fill: ${({ theme }) => theme.text};
    }
  }
`;
