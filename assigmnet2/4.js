var arry=[1,2,3,4,5,6,7,8,9,10]
var max_arry=arry[0]
var second_arrry=arry[0]
for(i=0;i<arry.length;i++){
    if(max_arry<arry[i])
        max_arry=arry[i]
}

console.log(max_arry)
