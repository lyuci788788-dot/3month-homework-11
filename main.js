// function number(arr, num) {
//   let minDiff = Infinity
//   let result = []
//   for (let i = 0; i < arr.length - 1; i++) {
//     let sum = arr[i] + arr[i + 1]
//     let mindiff = Math.abs(sum - num)
//     if (mindiff < minDiff) {
//       minDiff = mindiff
//       result = [arr[i], arr[i+1]]
//     }
//   }
//   return result
// }
// console.log(number([21, 43, 11, 3, 45, 4, 32, 54], 35));

//2-mashq

// function number(arr) {
//   let result = []
// let firstEven = arr.find(arr => arr % 2 === 0)

// if(firstEven === undefined){
//     return arr
// }

//   for (let i = 0; i < arr.length; i++) {

//     if(arr[i] % 2 === 0){
//       result.push(arr[i] + firstEven)
//     }else{
//       result.push(arr[i])
//     }
//   }
//   return result
// }
// console.log(number([1, 3, 5, 3, 33, 1, 3, 23]));

//3-mashq
// function num(arr) {
//   let result = []
//   let lastDigit = 0
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 1) {
//       lastDigit = arr[i]
//     }
//   }

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 1) {
//       result.push(arr[i] + lastDigit)
//     }
//   }
//   return result
// }
// console.log(num([2,55,21,44,3]));

//4-mashq
// function nums(arr) {
//   let result = []
//   let max = arr[0]
//   let min = arr[0]

//   for (let i = 0; i < arr.length; i++) {
//     if (max < arr[i]) {
//       max = arr[i]
//     }
//   }
//   for (let i = 0; i < arr.length; i++) {
//     if (min > arr[i]) {
//       min = arr[i]
//     }
//   }

//   for (let i = 0; i < arr.length; i++) {
//     if (max === arr[i]) {
//       arr[i] = min, result.push(min)
//     } else if (min === arr[i]) {
//       arr[i] = max, result.push(max)
//     } else {
//       result.push(arr[i])
//     }
//   }
//   return result
// }
// console.log(nums([23, 43, 12, 56, 64]));

//5-mashq
// function arr(arr) {
//   let result = []
//   let max = arr[0]
//   let maxIndex = 0

//   let min = arr[0]
//   let minIndex = 0

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//       max = arr[i]
//       maxIndex = i
//     }
//     if (arr[i] < min) {
//       min = arr[i]
//       minIndex = i
//     }
//   }
//   let start = Math.min(maxIndex, minIndex)
//   let end = Math.max(maxIndex, minIndex)

//   for (let i = start + 1; i < end; i++) {
//     arr[i] = 0

//   }

//   return arr
// }
// console.log(arr([2, 54, 4, 11, 1, 34, 11]));

//6-mashq
// function arr(arr) {

//   let minindex = arr.indexOf(Math.min(...arr));
//   let maxindex = arr.indexOf(Math.max(...arr));

//   let start = Math.min(maxindex, minindex)
//   let end = Math.max(maxindex, minindex)

//   return [
//     ...arr.slice(0, start + 1),
//     ...arr.slice(start + 1, end).reverse(),
//     ...arr.slice(end)
//   ]


// }

// console.log(arr([2, 54, 4, 11, 1, 34, 11]));

//7-mashq
// function arr(arr, num) {
// arr.splice(num, 1)
//   return arr
// }
// console.log(arr([54, 23, 65, 12], 1));

//8-mashq
// function arr(arr) {
//   let result = []
//   for (let i = 0; i < arr.length; i++) {
//       if(arr[i] === arr[i +1]){

//       }else{
//         result.push(arr[i])
//     }
//   }
// return result
// }
// console.log(arr([12, 43, 43, 23, 23, 54, 12, 23]));

// //9-mashq

// function arr(arr) {
//   let result = []
//   arr.filter(item => {
//     let count = arr.filter(num => num === item).length
//     if (count >= 3) {
//       result.push(item)
//     } else {

//     }
//   })
//   return [...new Set(result)]
// }
// console.log(arr([12, 12, 44, 54, 44, 44, 2, 22, 2, 2]));

//10-mashq
// function arr(arr) {
//   let result = 0
//   for (let i = 0; i < arr.length; i++) {
//     if(arr[i] % 2 === 0){
//       result += i
//     }
//   }
//   return result
// }
// console.log(arr([2, 43, 53, 23, 22, 53, 88, 10]));

//QO'SHIMCHA

//1-mashq
// let arr = [2, 5, 8, 3, 10]
// function sum(arr) {
//   let result = 0
//   for (let i = 0; i < arr.length; i++) {
//     result += arr[i]
//   }
//   return result
// }
// console.log(sum(arr));

//2-mashq
// function arr(positive) {
//   let result = []
//    for (let i = 0; i < positive.length; i++) {
//     if(positive[i] > 0){
// result.push(positive[i])
//     }
//    }
//    return result.length
// }
// console.log(arr([-2, 5, 0, 8, -1]));
//3-mashq
// function arr(num2) {
//   let result = []
//   for (let i = 0; i < num2.length; i++) {
//     result.push(num2[i] * 2)
//   }
//   return result
// }
// console.log(arr([2, 4, 6]));
// 4-mashq

// function arr(params) {
//   let result = []
//   for (let i = 0; i < params.length; i++) {
//     if(params[i] > 10){
// result.push(params[i])
//     }
//   }
//   return result
// }
// console.log(arr([4, 15, 8, 23, 10]));

//5-mashq
// function arr(params) {
//   return result = params.find((num) => num % 5 === 0)
// }
// console.log(arr([3, 7, 15, 20]));
//6-mashq
// function arr(params) {
//   return result = params.toSorted(function(a,b){
//     return b-a
//   })
// }
// console.log(arr([3, 7, 15, 20]));

//7-mashq
// function arr(params, k) {
//   let result = []
//   for (let i = 0; i < params.length; i++) {
//     if(params[i] !== k){
// result.push(params[i])
//     }
//   }
//   return result
// }
// console.log(arr([2, 5, 2, 8, 2], 2));
//8-mashq
// function arr(params) {
//   maxNumber = params[0]
//   for (let i = 0; i < params.length; i++) {
//     if(maxNumber < params[i]){
//       maxNumber = params[i]
//     }
//   }
//   return maxNumber
// }
// console.log(arr([12, 45, 7, 31]));

//9-mashq

// function arr(arr) {
//   let maxNum = arr[0]
//   let maxIndex = 0

//   let minNum = arr[0]
//   let minIndex = 0

//   for (let i = 0; i < arr.length; i++) {
//     if (maxNum < arr[i]) {
//       maxNum = arr[i]
//       maxIndex = i
//     }    if (minNum > arr[i]) {
//       minNum = arr[i]
//       minIndex = i
//     }
//   }

//   let start = Math.min(maxIndex, minIndex)
//   let end = Math.max(maxIndex, minIndex)

//   for (let i = start +1; i < end; i++) {
//     arr[i] = 0

//   }
//   return arr
// }
// console.log(arr([3, 15, 7, 2, 9, 20, 5]));

//10-mashq
// function set(arr) {

// return arr.filter((num, i) => i === 0 || num !== arr[i - 1])
  
// }
// console.log(set([1, 2, 2, 3, 3, 3, 4, 1]));

// //11-mashq
// function index(arr) {
//   let result = 0
//   for (let i = 0; i < arr.length; i++) {
//     if(arr[i] % 2 === 1){
//       result += i
//     }
//   }
//   return result
// }
// console.log(index([2, 5, 8, 3, 7]));


//12-mashq
// function arrr(arr) {
//   const tosorted = arr.toSorted(function(a, b) {
//   return  a - b
//   })

// let set =  [...new Set(tosorted)]
// return set[set.length-2]
// }
// console.log(arrr([12, 45, 23, 45, 31]));

//13-mashq
// function arrs(arr1, arr2) {
//   let result = []
//   for (let i = 0; i < arr2.length; i++) {
//   if(arr1.includes(arr2[i])){
// result.push(arr2[i])
//   }
//   }

//   return result
// }
// console.log(arrs([1, 2, 3, 4], [3, 4, 5, 6]));

//14-mashq

// function arr(arr) {
//  let result =  arr.filter(num => arr.filter(x => x === num).length >= 2)
//   return [...new Set(result)]
// }
// console.log(arr([2, 5, 2, 8, 5, 9]));

//15-mashq
// function arr(arr) {
//   let result = []
//   for (let i = 0; i < arr.length -1; i++) {
//   result.push(Math.abs(arr[i] - arr[i + 1]))
//   }
 
//   return result
// }
// console.log(arr([10, 4, 8, 3]));

//16-mashq
// function arr(arr) {
//   let zero = []
//   let result = []
//   for (let i = 0; i < arr.length; i++) {
//     if(arr[i] === 0){
// zero.push(arr[i])
//     }else{
// result.push(arr[i])
//     }
//   }

//   for (let i = 0; i < zero.length; i++) {
//     result.push(zero[i])
//   }
//   return result
// }
// console.log(arr([0, 4, 0, 2, 7, 0, 5]));
