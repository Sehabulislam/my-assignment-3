/** Problem 04 - (Delete / Store) */
var fileName= 'slipdf.txt' ;
//write your code here

if(fileName.includes('.pdf')){
    console.log('store');
}
else if(fileName.includes('.docx')){
    console.log('store');
}
else if(fileName.includes('#')){
    console.log('store');
}
else{
    console.log('Delete')
}