import { Component } from "react"
import { Card } from "react-bootstrap"

class SingleBook extends Component {
  render() {
    return (
      <>
        <Card onClick={() => this.props.onSelect(this.props.book.asin)}>
          <Card.Img variant="top" src={this.props.book.img} />
          <Card.Img variant="top" src={this.props.book.img} />
          <Card.Body>
            <Card.Title style={{ color: "black" }}>{this.props.book.title}</Card.Title>
          </Card.Body>
        </Card>
      </>
    )
  }
}

export default SingleBook

// ok praticamente io sto riempiendo dal padre una props che si chiama onSelect.
// La riempio con la funzione selectBook questa funzione si aspetta un asin come parametro per poterlo scrivere nello stato.
// Nel figlio associo all onclick la prop Onselect semplicemente passandogli come parametro il suo specifico asin..
// Quindi in realta' non sto facendo altro che associare all onclick la funzione del padre passando il parametro.. onclick --> funzione
// solo che e' strano perche' la prop e' in realta' una funzione ch vive nel padre e il parametro e' un altra props

//BookList passa a ogni SingleBook una funzione (selectBook) dentro la prop onSelect.
//Ogni SingleBook, quando viene cliccato, chiama onSelect passando il proprio asin (book.asin).
// Così BookList riceve l’asin e lo salva nello state.
