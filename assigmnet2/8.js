var arry=[1,2,3,4,5,6,7,8,9,10]
var positive=0;
var negative=0;
var zero=0;
for(i=0;i<arry.length;i++){
        if(arry[i]>0){
            positive+=1;
        }
        else if(arry[i]<0){
            negative+=1;
        }
        else{
            zero+=1;
        }
}
console.log(positive)
console.log(negative)
console.log(zero)