var FB = [] ;
var a = 0 ;
function FizzBuzz() {
    a = a+1

    

    if (a%3===0 && a%5===0) {
        FB.push("FizzBuzz")
    }
        
    else if (a%5===0) {
        FB.push("Buzz")
    }
    else if (a%3===0) {

        FB.push("Fizz")
        
    }
    else {
       FB.push(a)  
    };
    
   
    console.log(FB)
    
};
FizzBuzz();