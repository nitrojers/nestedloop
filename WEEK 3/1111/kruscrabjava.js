//while loop
let myNumber = 0;
while (myNumber < 5) {
    myNumber += 1;
    console.log(myNumber);
}

//while havethe while loop up there first then add to this
//to make do while loop {while,do, while}
do {
  console.log(myNumber);
} while (myNumber <5 );

//for loop from 0 - 3
for (let i = 0; i <= 3; i++) {
  console.log(i);
}

// for loop for every single letter
let name = "jerry";
for ( let i = 0; i <= name.length; i++) {
  console.log(name.charAt(i))
}