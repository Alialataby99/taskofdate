// تاسك الفرق بين العمر

let users = {
    name : "Ali",
    birthday: "1990-01-01",
};

let newDate = new Date("2025-04-11");  // صححت الصيغة أيضاً

// حوّل birthday من نص إلى Date object
let birthdayDate = new Date(users.birthday);

// الآن يمكن الطرح (النتيجة بالميلي ثانية)
let result = newDate - birthdayDate;

console.log(result/(1000*60*60*24)); // الفرق بالميلي ثانية
console.log(result /(1000*60*60*24 )+ " " +"Hello Ahmed, you are 23 years old!" ); // الفرق بالميلي ثانية

//تاسسك الثاني الخاص ب رقم عشري

let num = 10.4;
console.log (num.toFixed()); // تقريب الرقم العشري لأقرب عدد صحيح
console.log(num % 1);           // 0.4 (الجزء العشري)


// تاسك عمل اللوب

let numLoop = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30];
for(let i =0; i < numLoop.length; i++){

    if(numLoop[i] % 2 === 0){
        console.log("number is even " + numLoop[i]);

    }else{
        console.log("number is odd " + numLoop[i]);
    }
}