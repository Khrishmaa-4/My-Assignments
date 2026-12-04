let originalNumber = 121;
let reversedNumber = 0;
let temp = originalNumber;

if (originalNumber < 0) {
    console.log("The number is not a palindrome");
}
else {
    while (temp > 0) {
        let digit = temp % 10;
        reversedNumber = reversedNumber * 10 + digit;
        temp = (temp - digit) / 10;
    }

    if (originalNumber == reversedNumber) {
        console.log("The number is a palindrome");
    }
    else {
        console.log("The number is not a palindrome");
    }
}