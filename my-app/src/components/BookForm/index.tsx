import { useState } from "react";
import type { Book } from "../../types/Book";
import { Button, Form, Input, Title } from "./style";

type Props = {
    aoEnviar: (book: Book) => void
}

function BookForm({ aoEnviar }: Props) {

    const [title, setTitle] = useState<string>('')
    const [author, setAuthor] = useState<string>('')


    const enviar = (e: React.FormEvent) => {
        e.preventDefault();

        if (!title || !author) {
            window.alert("Preencha os dados para cadastrar um livro")
            return
        }

        aoEnviar({ title, author, status: "Não lido" });

        setTitle('')
        setAuthor('')
    }

    return (
        <Form onSubmit={enviar}>
            <Title>Cadastre a seguir o livre que deseja ler.</Title>
            <Input
                type="text"
                placeholder="Título do livro"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <Input
                type="text"
                placeholder="Autor do livro"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
            />
            <Button type="submit">Cadastrar</Button>
        </Form>
    )
}

export default BookForm;