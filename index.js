// Q-1

// let books = ["mathematics", "biology", "computer", "physics", "urdu", "pakistan studies", "sindhi", "chemistry"]

// let userinput = prompt("Choose anyone 1.(Issue Book) 2.(Return Book) 3.(Search Book) 4.(Show All Books)")
// let found = false

// if (userinput == 1) {
//     issuedBook = prompt("Enter Book Name to issued")

//     for (i = 0; i < books.length; i++) {
//         if (books[i] === issuedBook) {
//             books.splice(i, 1)
//             alert("Books issued succesfully")
//             found = true
//             break
//         }
//     } 
//     if (found == false) {
//         alert("Book Not Available")
//     }


// } else if (userinput == 2) {
//     returnedBook = prompt("Enter book name to returned")
//  books.push(returnedBook)
    
// } else if (userinput == 3) {
//     userSearch = prompt("Enter book name")

//     for (i=0; i<books.length; i++){
//         if (books[i] == userSearch) {
//         alert("Book available")   
//         break
//         }   
//     } if (books[i] != userSearch) {
//         alert("Book not available ")
//     }

// } else if (userinput == 4) {
//     for (i = 0; i < books.length; i++) {
//        document.write( books[i] + "<br>"
//        )
//     }
// }

// ----------------------------------------------------------


// Q-2

// let number = 8;
// let attempts=0

// for(let i=1; i <= 5; i++){
//  userGuess = +prompt("Enter a number")
//  attempts = i;
// if (userGuess === number) {
//     alert("Congratulations! You Won")
//     break
// }
// } if (userGuess !== number) {
//     alert("Better Luck Next Time")
//     alert("correct number is " + number)
   
// }  alert("numbers of attempts you used " + attempts)


// ---------------------------------------------------------------


// Q-3

let seatNo = ["seat1", "seat2", "seat3", "seat4", "seat5", "seat6", "seat7", "seat8", "seat9", "seat10", "seat11", "seat12", "seat13", "seat14", "seat15"]

let bookSeat =["seat16", "seat17", "seat18", "seat19", "seat20"]

let userDemand = +prompt("Choose one of the following \n  1.Book Seat \n  2.Cancel Seat \n 3. Show available Seat")

let found= false

if (userDemand === 1) {
    
    let requiredSeat = prompt("Enter a required seat number, eg ' seat1, seat4")

for (let i=0; i<seatNo.length; i++){
if (requiredSeat === seatNo [i]) {
    seatNo.splice(i,1)
    bookSeat.push(requiredSeat)
    console.log(bookSeat,seatNo);
    alert("Your " + requiredSeat + " is booked")
    found=true
    break
} 
} if (found === false) {
    alert("this seat is not available")
} 
} else if (userDemand === 2) {
    
    let cancelSeat = prompt("Enter your seat number to cancel")
    
    for (i=0; i<bookSeat.length; i++){
        if (cancelSeat === bookSeat[i]) {
bookSeat.splice(i,1);
seatNo.push(cancelSeat);          
console.log(bookSeat, seatNo);

alert("Your seat " + cancelSeat + " is cancelled")
found=true
break
} 
}if (found === false) {
    alert("This seat is not booked")
    }

} else if (userDemand === 3) {
    document.write(seatNo.join("<br>"))
}