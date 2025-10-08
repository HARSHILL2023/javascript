var income=1500000;
if(income<=250000){
    console.log("no tax");
}
else if(income>=250001 && income<=500000){
    console.log("5% tax");
}
else if(income>=500001 && income<=1000000){
    console.log("20%tax")
}
else{
    console.log("30% tax");
}