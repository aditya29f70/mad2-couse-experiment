/**
 * new concept called **iteration** 
 */

// let x= [1, 'b', a => a+1 ];
// x.length= 5;
// for (let i=0; i< x.length; i++){
//   console.log(`x :${x[i]} of type ${typeof(x[i])}`);
// }

//one other way of iterating --> 'i in' 
// 'in ' iteration - skips undefined entries
// for (const i in x){
//   console.log(`x : ${x[i]} of type ${typeof(x[i])}`);
// }

//one other way of iterating --> 'i of' -> iteration - not skips undefined - direct takes values from array

// for (const i of x){
//   console.log(`x : ${i} type  of ${typeof(i)}!!`);
// }
// console.log(x);

// 'in' meaning it is taking index from obj and 'of' mean it is taking direct val from obj

/**
 * Are obj iterable ? -> not directly there are certain methods are called Object.entries which helps for 'of' iteration
 */

// let x= {'a': 1, 'b': 'alpha', 'c':[3, 2, 1]};

// for (const i in x){
//   console.log(i); // i= key
//   // console.log(x[i]); //x[i] = key's value
// }

//instead if i use 'of' iterator

// for (const i of x){
//   console.log();
// }
//it is saying here that x is not iterable -> why this is happpend > bz 
//note: 'in' iterate over there property which is key but 'if' iterate over direct it's values that why in obj case it will be not iterable

//if you can use 'of' if you go within other of writting code

// console.log(Object.entries(x)); //-> array of key-value array
// Object is here is basically a class

// for (const [k, v] of Object.entries(x)){
//   console.log(k, v);
// }


/**
 * Creating arrays with holes
 */

//'new' syntex over here--> so 'new' syntex is use of creating new obj

// let x= new Array(5)
// console.log(x);
//Array(5) -> array or obj of 5 empty undefined things
//we can assign some value over that 

// x[1]= 10;
// x[3]= 'hello';
// for (const [k, v] of x.entries()){
//   console.log(`key : ${k} and value :${v} of type ${typeof(v)}`);
// }


/**
 * Spreading --> ... --> called spreading operator
 */
// let x= [1, 2, 3];
// let y= [0, ...x, 4]; //... means spreading of values of x whatever it have ; other wise if you only write x it will referance copy of x as array not it's values 

// console.log(x);
// console.log(y);

// //mean now if you change in x will not show in y
// x[1]= 100
// console.log(x);
// console.log(y);


// let z= [1, x, 2];
// console.log(z);

/**
 * Iteration and Transformation
 */

// let x= [1, -2, 3, -4, 5, 6, -7, 8];

// y= x.find(t=> t<0); //it's finding first values in x where it is <0

// console.log(x);
// console.log(y);

// eg2
// let s= ['s', 'i', 't', 'a', 'r', 'a', 'm'];

// c= s.find(t=> t==='r')

// console.log(c);

// now time see another method --> filter
// console.log(x.filter(t=> t<0)); // this will give all the values in x which is <0


// we also have 'map' fn -> fn of fn

// console.log(x.map(i=> i>0 ? '+' : '-')); //means where the values >0 put '+' else '-' -> and gives array of corresponding '+' and '-'

// 'filter' fn -> it goes each ele of array and if the ele satisfy it's condition then it return 'that exact value which is satisfied this'
// 'map' fn -> it also goes each element of the array of and those ele which satisfied it's condition , it's your hand at that position what you like to return 


// ##### now come to 'reduce' fn
// console.log(x.reduce((a, i)=> a+i, 0));
//.reduce() is a built-in JavaScript array method.
// applying a function to each element in the array, one at a time.
// array.reduce(callbackFn, initialValue)
// callbackFn is a function with parameters:

// a (the accumulator — stores the result so far)
// i (the current element of the array)

// initial value of a= 0 , i = first value of array= 1, a will be a+i= 1

// i could have reduce fn with multiplication also 
// console.log(x.reduce((a, i)=> a*i, 1));

// ##### so of other array methods
// console.log(x.sort());
// you will see it is not sorting number according sign values in negative
//  bz it does 'latsial sort' -> string base sort -> so -sign come first 
// what if i want to sort them as numbers , i have to explicitly tell sort them as numbers
// so basically i have to give a comparision fn (which often sort fn use b-a) -> next_value-value (sort arrange them according to there sign)

// console.log(x.sort((a, b)=> console.log(a, b)));
// // here a is next value and b is value
// console.log(x.sort((a, b)=> a-b));


/**
 * Destructuring
 */

// let x= [1, 2, 3];
// let [a, b]= x;
// console.log(x, a, b);
// this way you can partially get out values other ele are gotten ignored


// ####### object destructuring
const person={
  firstName: 'Albert',
  lastName: 'Pinto',
  age:'25',
  city:'Mumbai'
};
// const {firstName:fn, city:c}= person 
// console.log(person);
// console.log(fn); //through this now fn also refering the firstName key
// console.log(c); // c is refering city key of obj

// as here {firstName: fn , city: c} <-- basically we are making an obj and telling that --> take the firstName of obj and tell it 'fn'

// now see what happens if we do this

// const {lastName, age}= person;
// console.log(lastName); // meaning here throght lastName it first find that this key present if yes assign there value if that outer block lastName had any value other wise that value assign 'lastName' itself
// console.log(age);
// so this is for if we want rename things


// ##### you can also do this
const {firstName, ...rem}= person;
console.log(firstName);
console.log(rem); // rem is basically spreading all the key-value rest of firstName key-value --> in obj format



