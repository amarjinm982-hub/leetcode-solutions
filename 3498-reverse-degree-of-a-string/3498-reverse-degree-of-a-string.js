let reverseDegree = function(s) {
    let alphabet = "abcdefghijklmnopqrstuvwxyz";
    let sum =0;
    let position =1;

    for(let char of s){
        let value = 26-alphabet.indexOf(char);

        sum +=value * position;
        position++;
    }
    return sum;
};