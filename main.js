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
