var temp=32;
if(temp<0){
    console.log("Freezing Cold")
}
else if(temp<=15 && temp>=0){
    console.log("very cold");
}
else if(temp<=25 && temp>=16){
    console.log("Cold");

}
else if(temp<=35 && temp>=26){
    console.log("warm");
}
else{
    console.log("hot");
}