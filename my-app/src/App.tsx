import { useEffect, useState } from "react"
import BookForm from "./components/BookForm"
import type { Book } from "./types/Book"
import BookList from "./components/BookList"
import axios from "axios"
import { GlobalStyle } from "./styles/GlobalStyles"
import { Main, Title } from "./App.styles"

function App() {
  
  const API_URL = "https://crudcrud.com/api/5b3e115df8e84c53b95d414e4f381978"
  const [bookList, setBookList] = useState<Book[]>([])

  //Função que faz o POST para o banco de dados e reenderiza novamente na tela
  const addBook = (dados: Book) => {
    axios.post<Book>(`${API_URL}/bookList`, {
      title: dados.title,
      author: dados.author,
      status: dados.status
    })
    .then(response => setBookList(prev => [...prev, response.data]))
    .catch(error => console.error("Erro ao cadastrar o livro", error))
  }

  //Função que faz o GET para o banco de dados e reenderiza na tela
  useEffect(() => {
    axios
    .get<Book[]>(`${API_URL}/bookList`)
    .then(response => setBookList(response.data))
    .catch(error => console.error("Erro ao buscar os dados ao renderizar", error))
  }, [])

  //Função que faz o DELETE no banco de dados e reenderiza na tela
  const deleteBook = (id:number) => {
    axios
    .delete(`${API_URL}/bookList/${id}`)
    .then(() => {
      setBookList(prev => prev.filter((book) => book._id !== id))
    })
    .catch(error => console.error("Erro ao excluir livro", error))
  }

  //Função que altera o status do livro
  const markAsRead = (id:number) => {
    const book = bookList.find((dados) => dados._id === id)
    
    if(!book) return

    const updatedBook = {
      title: book.title,
      author: book.author,
      status: "Lido"
    }

    axios
    .put(`${API_URL}/bookList/${id}`, updatedBook)
    .then(() => {
      setBookList((prev) => 
        prev.map((data) => 
          data._id === id ? {...data, status: "Lido"} : data))
    })
    .catch(error => console.error("Erro ao atualizar o status do livro", error))
  }

  return (
    <Main>
      <GlobalStyle />
      <Title>Cátalogo de livros</Title>
      <BookForm aoEnviar={addBook} />
      <BookList onMarkAsRead={markAsRead} onDelete={deleteBook} bookList={bookList} />
    </Main>
  )
}

export default App
