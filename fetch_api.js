// TODO: Store the API's base URL in a constant
const BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api";

// TODO: Use fetch() with .then() to get all books and log them to the console
function getAllBooksWithThen() {
  fetch(BASE_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      console.log("All books (.then):", data.books);
    })
    .catch((error) => {
      console.error("Could not load the books list right now.", error.message);
    });
}

// TODO: Rewrite the same request as an async function using async/await
async function getAllBooksAsync() {
  // TODO: Wrap your requests in try...catch and log a friendly error message
  try {
    const response = await fetch(BASE_URL);

    // TODO: Check response.ok and throw an error if the request fails
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log("All books (async/await):", data.books);
    return data.books;
  } catch (error) {
    console.error("Could not load the books right now.", error.message);
  }
}

// TODO: Fetch a single book by its id and log its title and year using a template literal
// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
async function getBookById(id) {
  try {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      throw new Error(`Failed to reach API (status ${response.status})`);
    }

    const data = await response.json();
    const book = data.books.find((item) => item.id === id);

    if (!book) {
      throw new Error(`Book with id ${id} not found (404)`);
    }

    console.log(`${book.title} (${book.year})`);
    return book;
  } catch (error) {
    console.error(`Could not load book #${id}. Please try again.`, error.message);
  }
}

// TODO: Fetch the authors and the members at the same time using Promise.all()
async function getAuthorsAndMembers() {
  try {
    const [authorsResponse, membersResponse] = await Promise.all([
      fetch(BASE_URL),
      fetch(BASE_URL),
    ]);

    if (!authorsResponse.ok) {
      throw new Error(`Failed to load authors (status ${authorsResponse.status})`);
    }
    if (!membersResponse.ok) {
      throw new Error(`Failed to load members (status ${membersResponse.status})`);
    }

    const [authorsData, membersData] = await Promise.all([
      authorsResponse.json(),
      membersResponse.json(),
    ]);

    const authors = authorsData.authors;
    const members = membersData.members;

    console.log("Authors:", authors);
    console.log("Members:", members);
    return { authors, members };
  } catch (error) {
    console.error("Sorry, we had trouble loading authors and members.", error.message);
  }
}

//Console

getAllBooksWithThen();
getAllBooksAsync();
getBookById(4);
getBookById(999);
getAuthorsAndMembers();