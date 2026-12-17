const books = ["React Basics", "Learning TypeScript", "Advanced JavaScript"];

function BookList() {
  return (
    <ol>
      {books.map((book) => (
        <li key={book}>{book}</li>
      ))}
    </ol>
  );
}

export default BookList;
