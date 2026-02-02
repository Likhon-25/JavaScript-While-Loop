// Subtask-1:
//* Display sum of all the odd numbers from 81 to 131.
let i = 81;
let sum = 0;
while (i <= 131) {
    if (i % 2 === 1) {
        sum = sum + i;
        console.log('odd number', i)
    }
    i++
}
console.log('total sum of odd numbers from 81 to 131 is:', sum);

// Subtask-2:
//* Display sum of all the even numbers from 206 to 311.
