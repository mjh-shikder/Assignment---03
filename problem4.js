/** Problem 04 - (Delete / Store) */
var fileName= "slipdf.txt";
//write your code here

if (fileName.startsWith('#')) {
    console.log('Store')
}

else if (fileName.toLowerCase().endsWith('.pdf')) {
    console.log('Store')
}

else if (fileName.toLowerCase().endsWith('.docx')) {
    console.log('Store')
}

else {
    console.log('Delete')
}