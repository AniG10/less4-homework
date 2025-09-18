// 1.მოცემულია მასივი:
// let array1 = [14, 150, 'css', null, 'javascript', 25]:
// შექმენით ახალი მასივი map ფუნქციის საშუალებით შემდეგი ლოგიკით:
// თუ ელემენტი არის რიცხვი, ამ მასივში უნდა იყოს ამ რიცხვის კვადრატი.
// თუ ელემენტი არის სტირნგი, მაშინ ახალ მასივში უნდა  იყოს ეს ტექსტი დიდი ასოებით.
// სხვა შემთხვევაში ელემენტი უნდა დაემატოს უცვლელად.

let array1 = [14, 150, "css", null, "javascript", 25];

let newArray1 = array1.map((el) => {
  if (typeof el === "number") {
    return el ** 2;
  } else if (typeof el === "string") {
    return el.toUpperCase();
  } else {
    return el;
  }
});

console.log(newArray1);

// 2.prompt ფუნქციის საშუალებით კითხეთ მომხმარებელს შემდეგი კითხვა: საქართველოს დედაქალაქი?
// სწორი პასუხი ჩაწერეთ პატარა ასობიეთ და შეინახეთ ცვლადში. როდესაც მიიღებთ პასუხს მომხმარებლისგან,
// გადაიყვანეთ ეს პასუხი პატარა ასოებად და შეადარეთ სწორ პასუხს. თუ
// მომხმარებლის პასუხი სწორია, დაბეჭდეთ სწორია, თუ არა მაშინ დაბეჭდეთ არასწორია

let correctAnswer = "tbilisi";
let userAnswer = prompt("საქართველოს დედაქალაქი?");
userAnswer = userAnswer.toLowerCase();

if (userAnswer === correctAnswer) {
  console.log("true");
} else {
  console.log("falls");
}

// 3. მოცემულია მასივი, შემდეგი მნიშვნელობებით - let array2 =[“hello1”, 14,24, “hello2”]
// გამოიტანეთ მარტო ციფრები მეთოდის საშუალებით;

let array2 = ["hello1", 14, 24, "hello2"];
let numbers = array2.filter((el) => typeof el === "number");
console.log(numbers);

// 4. მოცემულია მასივი:
// let languages = ['html', 'css', 'javascript', ‘python’, 'php'];
// ფილტრის საშულებით გაფილტრეთ და გამოიტანეთ მარტო ის სიტყვა რომლის სიმბოლოების რაოდენობა იქნება 3-ზე მეტი;

let languages = ["html", "css", "javascript", "python", "php"];
let filtered = languages.filter((lang) => lang.length > 3);
console.log(filtered);

// 5. მოცემულია მასივი:
// let words = ['Madrid', 'rome', 'Milan', 'berlin'];
// filter მეთოდის საშუალებით დააბრუნეთ მასივი,
// რომელიც შედგება ისეთი სიტყვებისგან რომელიც შეიცავს ასო m-ს ან M-ს;

let words = ["Madrid", "rome", "Milan", "berlin"];
let withM = words.filter((word) => word.toLowerCase().includes("m"));
console.log(withM);

// 6. მოცემულია: let link = “https://google.com”. დაწერეთ ფუნქცია, რომელიც პარამეტრად იღებს ამ ცვლადს,
// და შეამოწმეთ მეთოდის საშუალებით არის თუ არა ამ ცვლადში “https://“.
// თუ კი გამოიტანეთ - კი მოიცავს, თუ არა - არა, არ მოიცავს

let link = "https://google.com";

function checkLink(str) {
  if (str.includes("https://")) {
    return "კი, მოიცავს";
  } else {
    return "არა, არ მოიცავს";
  }
}

console.log(checkLink(link));

// 7.მოცემულია მასივი:
// let array7 = [5,4,3,2,1];
// მეთოდის საშუალებით მიიღეთ ახალი მასივი, რომელშიც array7-ის მასივიდან
// თითოეული რიცხვი იქნება თავის თავზე გამრავლებული;

let array7 = [5, 4, 3, 2, 1];
let squared = array7.map((num) => num * num);
console.log(squared);

// 8. მოცემულია სტრინგი - ‘12345’, გაიგეთ ამ რიცხვებსის ჯამი. ( უნდა გადაიყავნოთ მასივში,
//  გამოთვალოთ ჯამი, და შემდგ თითოეული სტრინგი გადაიყავნოთ რიცხვში)

let str = "12345";
let arr = str.split("").map(Number);
let sum = arr.reduce((a, b) => a + b, 0);
console.log(sum);

// 9.Გამოთვალეთ ნებისმიერი რიცხვებს ჯამი reduce მეთოდით

let nums = [5, 10, 15];
let total = nums.reduce((a, b) => a + b, 0);
console.log(total);

// 10. Გაერთიანეთ სამი მასივის მნიშვენლობები let arr1 = [1, 2];
// let arr2 = [3, 4];
// let arr3 = [5, 6]; Ერთ მასივში:

let arr1 = [1, 2];
let arr2 = [3, 4];
let arr3 = [5, 6];

let merged = [...arr1, ...arr2, ...arr3];
console.log(merged);

// 11. მოცემულია მასივი, რომელშიც არის ერთზე მეტი მნიშვნელობა,
// მაგრამ კონკრეტულად რამდენი არ ვიცით, შეიძლება 100 ან 200 ან 10.
// მაგ: arr  splice მეთოდის საშუალებით წაშალეთ ბოლოს წინა მნიშვნელობა და მაგის მაგივრად ჩასვით “strawberry”.

let array11 = [1, 2, 3, 4, 5];
array11.splice(array11.length - 2, 1, "strawberry");
console.log(array11);

// 12. მოცემულია სტრინგი: let info= ‘good day”, ამოიღეთ სიტყვა day და ჩასვით ახალ ცვლადში slice მეთოდის საშუალებით.

let info = "good day";
let word = info.slice(5);
console.log(word);

// 13. დაწერეთ ფუნქცია, რომელიც პარამეტრად იღებს სტრინგს, და დააბრუნებს ჩაწერილი სტრინგის სიგრძეს.

function getLength(str) {
  return str.length;
}
console.log(getLength("hello"));

// 14. შექმენით მასივი, რომლის საწყისი მნიშვნელობა იქნება რიცხვები: 5, 25, 89, 120, 36;
//   მასივის ბოლოში დაამატეთ ორი ელემენტი(სტრინგი): javascript და python;
//   მასივის დასაწყისში კი დაამატეთ ელემენტი(სტრინგი): html და css;
//   გამოიტანეთ ეკრანზე, რამდენი ელემენტი გაქვთ მასივში;
//   წაშალეთ მასივიდან პირველი და ბოლო ელემენტი;

let array14 = [5, 25, 89, 120, 36];
array14.push("javascript", "python");
array14.unshift("html", "css");
console.log(array14.length);
array14.shift();
array14.pop();
console.log(array14);

// 15. შექმენით მასივი, შემდეგი ელემენტებით:ფორთოხალი,ბანანი,კივი;
//   გამოიტანეთ ინფორმაცია ეკრანზე თუ რამდენი ელემენტი გაქვთ მასივში;
//   მასივის ბოლოს დაამატეთ ორი ელემენტი: ვაშლი და ანანასი;
//   მასივის დასაწყისში კი დაამატეთ ელემენტი: საზამთრო;
//   გამოიტანეთ ეკრანზე, რამდენი ელემენტი გაქვთ მასივში;
//   მასივის მე-3 ადგილას დაამატეთ ელემენტი: მანგო;
//   წაშალეთ მასივიდან პირველი და ბოლო ელემენტი;
//   გამოიტანეთ ეკრანზე, თუ რამდენი ელემენტი დარჩა მასივში;

let fruits = ["ფორთოხალი", "ბანანი", "კივი"];
console.log(fruits.length);

fruits.push("ვაშლი", "ანანასი");
fruits.unshift("საზამთრო");
console.log(fruits.length);

fruits.splice(2, 0, "მანგო");
fruits.shift();
fruits.pop();

console.log(fruits.length);
console.log(fruits);

// 16. მოცემულია მასივი let array16 =[1, 2, 3, 4, 5]. splice მეთოდის საშუალებით მიიღეთ: [1, 2, 3, 'a', 'b', 'c', 4, 5].

let array16 = [1, 2, 3, 4, 5];
array16.splice(3, 0, "a", "b", "c");
console.log(array16);

// 17. მოცემულია მასივი: let array17 =  [15, 100, 25, 10, 36]
//  წაშალეთ ამ მასივიდან რიცხვი 10;

let array17 = [15, 100, 25, 10, 36];
let index = array17.indexOf(10);
if (index !== -1) {
  array17.splice(index, 1);
}
console.log(array17);

// 18. მოცემულია მასივი:   let array18 = [ 1, 2 , 3 , 4, 5]
// Splice მეთოდის საშალებით 3-ის მაგივრად ჩასვით სიტყვა three;

let array18 = [1, 2, 3, 4, 5];
array18.splice(2, 1, "three");
console.log(array18);

// 19. მოცემულია მასიცი:
// let array19 = [14, 150, 'css', null, 'javascript', 25];
// შექმენით ახალი მასივი map ფუნქციის საშუალებით შემდეგი ლოგიკით: თუ ელემენტი არის რიცხვი, ამ მასივში უნდა იყოს ამ რიცხვის კვადრატი. თუ ელემენტი არის სტირნგი, მაშინ ახალ მასივში უნდა იყოს ეს ტექსტი დიდი ასოებით. სხვა შემთხვევაში ელემენტი უნდა დაემატოს უცვლელად.

let array19 = [14, 150, "css", null, "javascript", 25];
let newArray19 = array19.map((el) => {
  if (typeof el === "number") {
    return el ** 2;
  } else if (typeof el === "string") {
    return el.toUpperCase();
  } else {
    return el;
  }
});
console.log(newArray19);

// 20. მოცემულია მასივი:
// let  array20 = [12, 25, 3, 6, 8, 14, 7, 23];
// map-ის გამოყენებით შექმენით ახალი მასივი, რომელშიც array20 მასივიდან თითოეული ელემენტი იქნება 3-ზე გაყოფილი;

let array20 = [12, 25, 3, 6, 8, 14, 7, 23];
let divided = array20.map((num) => num / 3);
console.log(divided);

// 21. მოცემულია მასივი: let array21 =['apple', 'orange', 'mango', 'kiwi'].
// მეთოდის საშუალებით მიიღეთ: ['apple', 'orange', 'strawberry', 'avocado','mango', 'kiwi'  ].

let array21 = ["apple", "orange", "mango", "kiwi"];
array21.splice(2, 0, "strawberry", "avocado");
console.log(array21);

// 22.მოცემულია მასივი:let numbers = [12, 56, 18, 35, 10];
// მეთოდის საშუალებით ამოიღეთ მხოლოდ ლუწი რიცხვები;

let numbers22 = [12, 56, 18, 35, 10];
let even = numbers22.filter((num) => num % 2 === 0);
console.log(even);

// 23. მოცემულია მასივი:
// let array23 = [1,2,3,4,5];
// reduce მეთოდის საშუალებით მიიღეთ რიცხვების გამრავლების შედეგი (1 * 2 * 3 * 4 * 5)

let array23 = [1, 2, 3, 4, 5];
let product = array23.reduce((a, b) => a * b, 1);
console.log(product);
