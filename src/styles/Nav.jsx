import styled from "styled-components";

const Nav = styled.nav`
  background-color: lightblue;
  border-radius: 30px;
  padding: 1px 1px;
  min-width: 500px;
  max-width: 900px;
  justify-self: center;
  & > ul {
    display: flex;
    flex-direction: row;
    user-select: none;
    width: 100%;
    & > li {
      list-style: none;
      margin: 0 20px 0 20px;
      background-color: green;
      padding: 10px 20px;
      border-radius: 30px;
      cursor: pointer;
      transition-duration: 50ms;
      transition-property: all;

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 5px 5px hsl(0, 0%, 0%);
      }
      &:active {
        transform: translateY(0px);
        box-shadow: none;
      }

      & > a {
        text-decoration: none;
        color: white;
        font-weight: bold;
        font-size: 1.3rem;
      }
    }
  }
`;

export default Nav;
