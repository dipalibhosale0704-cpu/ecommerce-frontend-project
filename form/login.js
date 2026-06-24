let form = document.querySelector('#form');
let userName = document.querySelector('#userName')
// console.log(userName);
let pass = document.querySelector('#pass');
// console.log(form);

let obj = {
    userName: '',
    password:''
}      

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    // console.log(userName.value);
    // console.log(pass.value);
    obj.userName = userName.value
    obj.password = pass.value
    // console.log(obj);

    sessionStorage.setItem('userLoginData', JSON.stringify(obj))



})