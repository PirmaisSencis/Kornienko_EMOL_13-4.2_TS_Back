// //first task

abstract class BankExpense {
    protected accountNumber:number;
    protected ownerName:string;
    protected serviceCharge:number;
    protected balance:number;
    constructor(accountNumber:number, ownerName:string, serviceCharge:number,balance:number){
    this.accountNumber = accountNumber,
    this.ownerName = ownerName,
    this.serviceCharge = serviceCharge,
    this.balance = balance
}
    abstract monthUpdate():number
}
class RegularAccount extends BankExpense{
    constructor(accountNumber:number,ownerName:string,balance:number){
        super(accountNumber,ownerName,0,balance)
    }
    monthUpdate():number{
        return this.balance
    }
}
class DepositAccount extends BankExpense{
    constructor(accountNumber:number,ownerName:string,balance:number){
        super(accountNumber,ownerName,0.01,balance)
    }
    monthUpdate(): number {
        return this.balance += this.balance * this.serviceCharge
    }
}
class CreditAccount extends BankExpense{
    constructor(accountNumber:number,ownerName:string,balance:number){
        super(accountNumber,ownerName,0.25,balance)
    }
    monthUpdate(): number {
       return this.balance -= this.balance * this.serviceCharge
    }
}
const regularAccount:RegularAccount = new RegularAccount(1,"Mark",1000)
console.log(regularAccount.monthUpdate())
const depositAccount:DepositAccount = new DepositAccount(2,"Octavian",20000)
console.log(depositAccount.monthUpdate())
const creditAccount:CreditAccount = new CreditAccount(3,"Petro",10000)
console.log(creditAccount.monthUpdate())
// //second task

abstract class Weapon {
    protected name:string;
    protected damage:number;
    constructor(name:string, damage:number){
        this.name = name,
        this.damage = damage
    }
    abstract showInfo():void
}
class RangeWeapon extends Weapon{
    protected range:number;
    constructor(name:string, damage:number, range:number, ){
        super(name,damage)
        this.range = range
    }
    showInfo(): void {
        console.log(`${this.name} attack on distant ${this.range} m and deals ${this.damage} damage`)
    }
}
class FireWeapon extends RangeWeapon{
    protected ammo: number;
    constructor(name:string, damage:number, range:number, ammo:number){
        super(name,damage,range)
        this.ammo = ammo
    }
    showInfo(): void {
        if(this.ammo > 0) {
            console.log(`${this.name} have ${this.ammo} bullets and deal ${this.damage} damage`)
        }
        else {
            console.log(`${this.name} is empty. You should reload him`)
        }
    }
    reload(bullets:number):void{
        this.ammo === 0
        this.ammo = bullets
        console.log(`${this.name} is reloaded. Your ammo capacity is equal to ${this.ammo}`)
    }
}
class Pistol extends FireWeapon {
    protected fireRate: number 
    constructor(name:string, damage:number, range:number, ammo:number, fireRate:number){
        super(name,damage,range,ammo)
        this.fireRate = fireRate
    }
    showInfo(): void {
        if(this.fireRate > 0){
            console.log(`Your ${this.name} shoots ${this.fireRate} in one minute`)
        }
        else{
            console.log(`${this.name} aren't shooting or broken :<`)
        }
    }
    fullBlast():void {
        console.log(`You need ${(this.ammo / this.fireRate).toFixed(2)} minutes to devastate your pistol`)
    }
}
class SmartPistol extends Pistol{
    protected headShotChance:number
    constructor(name:string, damage:number, range:number, ammo:number, fireRate:number,headShotChance:number){
        super(name,damage,range,ammo,fireRate)
        this.headShotChance = headShotChance
    }
    showInfo(): void {
        if(this.headShotChance === 100){
            console.log("The smart pistol belongs to you 🐱‍👤")
        }
        else{
            console.log("Your headShot chance is depending on your skill")
        }
    }
    headShot():void{
        if(this.ammo > 0){
            this.ammo--
            console.log(`${this.name} made headShot. Your damage grew up to 2x!`)
        }
    }
}
const specialWeapon:SmartPistol = new SmartPistol("MK6",50,10,12,480,100)
specialWeapon.showInfo()
specialWeapon.reload(12)
specialWeapon.fullBlast()
specialWeapon.headShot()

// //third task
// abstract class Person{
//     protected name:string;
//     protected hours:number;
//     protected money:number;
//     protected salaryPerHour = 30;
//     protected defaultNumberHour = 160
//     constructor(name:string,hours:number,money:number,salaryPerHour:number,defaultNumberHour:number){
//         this.name = Person.randomName(),
//         this.hours = hours,
//         this.money = money,
//         this.salaryPerHour = salaryPerHour,
//         this.defaultNumberHour = defaultNumberHour
//     }
// get Name():string{
//     return this.name
// }
// get Hours():number{
//     return this.money
// }
// set Hours(hour:number){
//     this.hours = hour
// }
// get Money():number{
//     return this.money
// }
// set Money(money:number){
//     this.money = money
// }
// static randomName():string{
//     const names = ["Іван", "Олена", "Марія", "Петро", "Андрій", "Софія", "Юлія", "Дмитро",
//   "Наталя", "Василь", "Олександр", "Ганна", "Богдан", "Катерина", "Роман", "Ірина",
//   "Максим", "Назар", "Леся", "Тетяна", "Олег", "Світлана", "Ярослав", "Аліна",
//   "Михайло", "Дарина", "Віктор", "Зоряна", "Степан", "Руслана", "Юрій", "Віра",
//   "Григорій", "Лідія", "Арсен", "Лариса", "Тарас", "Ніка", "Борис", "Жанна"];
//   return names[Math.floor(Math.random() * names.length)]
// }
// abstract calculateSalary(workingTime:number):number
// }
// class Professor extends Person{
//     private coefficient:number = 3;
//     private extraCoefficient:number = 5;
// calculateSalary(workingTime: number): number {
    
// }
// }
