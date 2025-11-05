import styled from "styled-components";

type Props = {
    lido: boolean;
}

export const MainDiv = styled.div`
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 10px 20px;
    box-shadow: 0px 0px 5px #0000005e;
    border-radius: 10px;
    margin-block: 20px;
`

export const BookDiv = styled.div<Props>`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    color: ${({lido}) => ( lido ? "gray" : "black")};
`

export const ButtonDiv = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    gap: 20px;
    align-items: center;
`

export const DeleteButton = styled.button`
    background-color: #ff0000;
    color: white;
    border: none;
    padding: 7px;
    width: 125px;
    border-radius: 5px;
    box-shadow: 0px 0px 2px #0000004e;
    font-weight: bolder;

    &:hover{
        background-color: #da0101ff;
        cursor: pointer;
    }
`

export const MarkAsReadButton = styled.button<Props>`
    background-color: ${({lido}) => ( lido ? "gray" : "#0b9d0bff")};
    color: white;
    font-weight: bolder;
    width: 125px;
    padding: 7px;
    border: none;
    border-radius: 5px;

    &:hover{
        background-color: ${({lido}) => ( lido ? "gray" : "#097c09ff")};
        cursor: pointer;
    }
`