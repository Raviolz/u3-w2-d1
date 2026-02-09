import { Component } from "react"
import SingleBook from "./SingleBook"
import { Col, Form, Row } from "react-bootstrap"
import CommentArea from "./CommentArea"

class BookList extends Component {
  selectBook = (asin) => {
    this.setState({ selectedAsin: asin })
  }

  state = {
    searchQuery: "",
    selectedAsin: null,
  }

  render() {
    return (
      <>
        <Row>
          <Col xs={12} md={8}>
            <Row className="justify-content-center mt-5">
              <Col xs={12} md={4} className="text-center">
                <Form.Group>
                  <Form.Control
                    type="search"
                    placeholder="Cerca un libro"
                    value={this.state.searchQuery}
                    onChange={(e) => this.setState({ searchQuery: e.target.value })}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="g-2 mt-3">
              {this.props.books
                .filter((b) => b.title.toLowerCase().includes(this.state.searchQuery))
                .map((b) => (
                  <Col xs={12} md={4} key={b.asin}>
                    <SingleBook book={b} onSelect={this.selectBook} />
                  </Col>
                ))}
            </Row>
          </Col>
          <Col className="mt-5 pt-5 bt-5">{this.state.selectedAsin ? <CommentArea asin={this.state.selectedAsin} /> : <div>Seleziona un libro</div>}</Col>
        </Row>
      </>
    )
  }
}

export default BookList
