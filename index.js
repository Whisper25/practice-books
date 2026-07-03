//console.table(books);

//
function filterBooksByGenre(books, genre) {
  return books.filter((book) => book.genre === genre);
}
const booksGenre = filterBooksByGenre(books, "Пригоди");
//console.table(booksGenre);

//
function filterBooksByPages(books, from, to) {
  return books.filter((book) =>book.pages >= from && book.pages <=to);
}
const pagesCount = filterBooksByPages(books, 200, 500);
console.table(pagesCount);
//

function sortBooksByPages(books){
    return books.toSorted((a,b)=>a.pages-b.pages)
}
const booksPagesSort=sortBooksByPages(books);
console.table(booksPagesSort);

//




function sortBooksByYearCreate(books){
    return books.toSorted((a,b)=>b.yearCreate-a.yearCreate)
}
const booksYearSort=sortBooksByPages(books);
console.table(booksYearSort);

//
function getTitleByAuthor(books, author){
    return books.filter((book)=>book.author===author).map((book)=>book.title);
}
const titlesByAuthor = getTitleByAuthor(books, 'Герман Мелвілл');
console.table(titlesByAuthor);




//
function getAuthorByYear(books, yearCreate){
    return books.filter((book)=>book.yearCreate===yearCreate).map((book)=>book.author)
}
const authorByYear = getAuthorByYear(books, 1997);

//
function sortBooksByTitleInGenre(books, genre) {
    return books.filter((book) => book.genre === genre).toSorted((book1, book2)=>{
        if(book1.title===book2.title){
            return 0;
        }
        if(book1.title>book2.title){
            return 1;
        }
        if(book1.title<book2.title){
            return -1;
        }
    })
}









