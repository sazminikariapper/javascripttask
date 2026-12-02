const studentName = "Sazmini";
const studentAge = 20;
const courseName = "JavaScript";
const courseFee = 50000;

let registrationStatus = "Pending";

// Update registration status
registrationStatus = "Approved";

// Calculate 10% discount
const discountPercentage = 10;
const discountAmount = courseFee * discountPercentage / 100;

// Calculate final course fee
const finalCourseFee = courseFee - discountAmount;

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);
console.log("Course Name:", courseName);
console.log("Course Fee:", courseFee);
console.log("Registration Status:", registrationStatus);
console.log("Discount:", discountPercentage + "%");
console.log("Discount Amount:", discountAmount);
console.log("Final Course Fee:", finalCourseFee);