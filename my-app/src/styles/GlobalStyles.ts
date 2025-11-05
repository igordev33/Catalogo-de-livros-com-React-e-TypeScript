import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        background-image: linear-gradient(to top, #3c006b, #9948d9);
        background-repeat: no-repeat;
        background-size: cover;
        background-attachment: fixed;
    }
`