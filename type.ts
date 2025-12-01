type User = {
    name: string;
    id : number;
}

const user1 : User = {
    id : 16306,
    name: 'Noman',
}

console.log(user1)

interface IUser {
    name: string;
    id : number
}

const user2 = {
    name : "Maisa Monoara Moule",
    id : 16306
}

type Role = {
    role : 'admin' | 'user'
}

type UserWithRole = User & Role

const user23 : UserWithRole = {
    name : 'Noman',
    id :123,
    role : "admin",
}

console.log(user23)

type IsAdmin = boolean

const isAdmin : IsAdmin = false


interface IUserWithRole extends IUser{
    role : 'admin' | 'user'
}


const user5 : IUserWithRole = {
    name :'Noman' ,
    id : 123,
    role : 'user'
}

// interface for function 

type Add = (num1 : number , num2 : number) => number;

const add : Add = (num1 , num2) => num1 + num2

interface IAdd {
     
}


type Friends = string[]
const friends : Friends = ['Person1', 'Person2' , 'Person3']