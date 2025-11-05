import type { Book } from "../../types/Book";
import { BookDiv, ButtonDiv, MainDiv, DeleteButton, MarkAsReadButton } from "./style";

type Props = {
    book: Book,
    onDelete: (id:number) => void
    onMarkAsRead: (id:number) => void
}

function BookItem({ book, onDelete, onMarkAsRead }: Props) {

    const estaLido = book.status === "Lido";

    return (
        <MainDiv>
            <BookDiv lido={estaLido}>
                <h3>{book.title}</h3>
                <p>Autor: {book.author}</p>
                <p>Status: {book.status}</p>
            </BookDiv>
            <ButtonDiv>
                <DeleteButton onClick={() => onDelete(book._id!)}>Excluir</DeleteButton>
                <MarkAsReadButton lido={estaLido} onClick={() => onMarkAsRead(book._id!)}>Marcar como lido</MarkAsReadButton>
            </ButtonDiv>
        </MainDiv>
    )
}

export default BookItem;