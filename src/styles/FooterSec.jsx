import styled from "styled-components";

export const FooterSec = styled.footer`
  display: flex;
  flex-direction: row;
  justify-content: center;

  background-color: lightblue;
  width: 100%;
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  & > section {
    width: 300px;
    justify-content: center;
    margin-left: 10px;
    margin-right: 10px;
  }
`;

export const SocialMediaSec = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 100px;
  & > img {
    width: 50px;
    height: 50px;
    margin: 5px;
    padding: 5px;
    border-radius: 5px;

    display: flex;
    align-items: center;
    justify-content: center;

    background-color: transparent;
    transition: background-color 0.2s ease;

    &:hover {
      background-color: rgba(0, 0, 0, 0.18);
    }
  }
`;
