const myLibrary = [];
const booksFlex = document.getElementById('booksFlex');
const newBookBtn = document.getElementById('newBookBtn');
const bookFormDialog = document.getElementById('bookFormDialog');
const bookForm = document.getElementById('bookForm');
const closeFormBtn = document.getElementById('closeFormBtn');

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleRead = function() {
    this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    displayBooks(); 
}

function removeBookFromLibrary(bookId) {
    const index = myLibrary.findIndex(book => book.id === bookId);
    if (index > -1) {
        myLibrary.splice(index, 1);
        displayBooks(); 
    }
}

function displayBooks() {
    booksFlex.innerHTML = ''; 

    myLibrary.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.dataset.id = book.id; 
        bookCard.classList.add('book-card');

        const detailsDiv = document.createElement('div');

        const titleElement = document.createElement('h3');
        titleElement.textContent = book.title;

        const authorElement = document.createElement('p');
        authorElement.classList.add('book-author');
        authorElement.textContent = `by ${book.author}`;

        const pagesElement = document.createElement('p');
        pagesElement.classList.add('book-pages');
        pagesElement.textContent = `${book.pages} pages`;

        const statusElement = document.createElement('p');
        statusElement.classList.add('book-status');
        statusElement.textContent = `Status: `;

        const statusSpan = document.createElement('span');
        statusSpan.textContent = book.read ? 'Read' : 'Unread';
        statusSpan.classList.add(book.read ? 'status-read' : 'status-unread');
        statusElement.appendChild(statusSpan);

        detailsDiv.appendChild(titleElement);
        detailsDiv.appendChild(authorElement);
        detailsDiv.appendChild(pagesElement);
        detailsDiv.appendChild(statusElement);

        const bookBtns = document.createElement('div');
        bookBtns.classList.add('bookBtns');

        const toggleReadBtn = document.createElement('button');
        toggleReadBtn.classList.add('toggle-read-btn');
        toggleReadBtn.textContent = 'Read Status';
        toggleReadBtn.addEventListener('click', () => {
            book.toggleRead(); 
            displayBooks(); 
        });

        const removeBtn = document.createElement('button');
        removeBtn.classList.add('remove-btn');
        removeBtn.textContent = 'Remove';
        removeBtn.addEventListener('click', () => {
            removeBookFromLibrary(book.id);
        });

        bookBtns.appendChild(toggleReadBtn);
        bookBtns.appendChild(removeBtn);

        bookCard.appendChild(detailsDiv);
        bookCard.appendChild(bookBtns);

        booksFlex.appendChild(bookCard);
    });
}

newBookBtn.addEventListener('click', () => {
    bookForm.reset(); 
    bookFormDialog.showModal();
});


bookForm.addEventListener('submit', (e) => {
    e.preventDefault(); 

    const formData = new FormData(bookForm);
    const title = formData.get('title');
    const author = formData.get('author');
    const pages = parseInt(formData.get('pages'));
    const read = formData.has('read');

    addBookToLibrary(title, author, pages, read);
    bookFormDialog.close(); 
});

closeFormBtn.addEventListener('click', () => {
    bookFormDialog.close();
});

