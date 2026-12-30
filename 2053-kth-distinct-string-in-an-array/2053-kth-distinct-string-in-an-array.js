let kthDistinct = function(arr, k) {
    for(let word of arr){
       let count = 0;

       for(let item of arr){
        if(word === item){
            count++;
        }
       }
       if(count ===1){
          k--;
          if(k===0){
            return word;
          }
       }
    }
    return "";
};