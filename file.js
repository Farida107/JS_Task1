//Part 1

// 1 
let result = Number("123") + 7
console.log(result)

//2
function checkFalsy(value){
    if(!value){
        return "invalid"
    }
    return "valid"
}
console.log(checkFalsy(0))

//3
for(var i=1;i<=10;i++){
    if(i%2 ==0){
        continue;
    }
    console.log(i)
}

//4
function getEvenNumbers(arr){
   return arr.filter(num => num%2 === 0)
}
console.log(getEvenNumbers([1,2,3,4,5]))

//5
function mergeArrays(arr1 , arr2){
    return [...arr1,...arr2]
}
console.log(mergeArrays([1,2,3],[4,5,6]))

//6
function getDay(num){
    switch(num){
        case 1: return "sunday";
        case 2: return "monday";
        case 3: return "tuesday";
        case 4: return "wednesday";
        case 5: return "thursday";
        case 6: return "friday";
        case 7: return "saturday";
        default:return "invalid day"; 
    }
}
console.log(getDay(2))

//7
function getLength(arr){
  return arr.map(str => str.length);
}
console.log(getLength(["a","ab","abc"]))

//8
function isDivisible(num){
    if(num%3 ===0 && num%5 ===0){
        return "divisible by both"
    }
    return "not divisible by both"
}
console.log(isDivisible(15))

//9
var square = num => num*num;
console.log(square(5))

//10
function formatObject(person){
  let {name , age} = person
  return `${name} is ${age} years old`
}
console.log(formatObject({name:"john" , age:"25"}))

//11
function sumParameters(...nums){
return nums.reduce((sum,num) => sum+num , 0)
}
console.log(sumParameters(1,2,3,4,5))

//12
function delaySuccess(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success")
        }, 3000);
    });
}
delaySuccess().then(console.log)

//13
function findLargest(arr){
  return Math.max(...arr)
}
console.log(findLargest([1,3,7,2,4]))

//14
function returnKeys(obj){
return Object.keys(obj)
}
console.log(returnKeys({name:"john" , age:30}))

//15
function splitWords(str){
 return str.split(" ")
}
console.log(splitWords("The quick brown fox"))


//Part 2 

//1 
// forEach : 1- بتشتغل علي arrays فقط        
//           2- بستخدمها لو عايزة انفذ حاجة علي كل عنصر بس

// for ..of : 1- بتشتغل علي اي loops 
//            2- بتعبر عن الvalues اللي جوا الarray 
//            3- بستخدمها لما ابقي عايزة اتحكم في التكرار


//2
//Hoisting : Javascript بترفع تعريفات الvariables لأعلى الscope قبل التنفيذ
console.log(x)
var x = 5;   //undefined 

//TDZ(temporal dead zone) : الvariable بيكون مرفوع بس مش متاح قبل ما اعمله assignment (بيحصل مع let و const)
console.log(y)
let y = 10; //error


//3 
// == : يقارن بين الvalues فقط
// === : يقارن بين الvalues والtype


//4 
//بيستخدم علشان يعالج الأخطاء قبل ما يبوظ الprogram
//في async/await : مهم علشان نتحكم في الأخطاء اللي بتيجي من الAPI أو الpromises


//5 
//conversion(explicit) : بنحول النوع بنفسنا 
Number("123")
String(123)

//coercion(implicit) : JavaScript بتحول النوع تلقائي
"3" + 2 //32
"3" - 2 //1
