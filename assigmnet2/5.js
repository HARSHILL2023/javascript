var arry=[1,2,3,4,5,6,7,8,9,10]
var min_arry=arry[0];
for(i=0;i<arry.length;i++){
    if(arry[i]<min_arry){
        min_arry=arry[i]
    }
}
console.log(min_arry)