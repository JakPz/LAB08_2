
function renderBooks(books) {
  const el = document.getElementById("book-list");
  
  if (books.length === 0) {
    el.innerHTML = "<p>No books found.</p>";
    return;
  }

  el.innerHTML = books.map(b => `
    <div class="book-item" style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; padding: 8px;">
      <span><strong>${b.bookNo}.</strong> ${b.bookName}</span>
      
      <form action="/books/delete" method="POST" style="margin: 0;">
        <input type="hidden" name="bookNo" value="${b.bookNo}">
        <button type="submit" style="background: #c92929; color: white; border: none; padding: 4px 8px; cursor: pointer; border-radius: 4px;">
          Delete
        </button>
      </form>
    </div>
  `).join("");
}

async function loadBooks() {
  const res = await fetch("/books");
  const books = await res.json();
  renderBooks(books);
}

async function searchHandler() {
  const query = document.getElementById("search-input").value;
  const res = await fetch(`/books/search?q=${query}`);
  const filteredBooks = await res.json();
  renderBooks(filteredBooks); 
}

window.addEventListener("DOMContentLoaded", loadBooks);