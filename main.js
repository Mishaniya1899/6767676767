let age=+prompt ("Введите число")
if (age<=1 && age>0) {
    alert("1 Banana")
}else if (age >1 ) {
    alert(age+ "Bananas")}
  let js = prompt("Введите число:");
console.log(`Четные числа до ${js}:`);
for (let i=2;i<=js; i++) {
    if(i%2===0 )
        console.log(i);
        
}
let num1=prompt("Введите число")
let num2=prompt("Введите степень")
let answer=1
for (let i=0;i<num2; i++) {
    answer=num1*num2
    
    
}
alert("Результат:"+answer)