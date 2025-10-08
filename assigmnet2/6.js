var arry=[1,2,3,4,5,6,7,8,6,10]
var even=0;
var odd=0;
for(i=0;i<arry.length;i++){
    if(arry[i]%2==0){
        even=even+1;
    }
    else{
        odd=odd+1;
    }
}
console.log(even)
console.log(odd)