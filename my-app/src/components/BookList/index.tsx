import type { Book } from "../../types/Book";
import BookItem from "../BookItem";
import { Div } from "./style";

type Props = {
    bookList: Book[]
    onDelete: (id:number) => void
    onMarkAsRead: (id:number) => void
}

function BookList({ bookList, onDelete, onMarkAsRead }: Props) {

    if (bookList.length === 0){
        return(
           <p>Nenhum livro cadastrado</p> 
        )
    }

    return (
        <Div>
            {
                bookList.map(data => (<BookItem onMarkAsRead={onMarkAsRead} onDelete={onDelete} book={data} key={data._id}/>))
            }
        </Div>
    )
}

export default BookList;