let number=document.querySelector('#number')
let plus=document.querySelector('#plus')
let minus=document.querySelector('#minus')
let reset=document.querySelector('#reset')
let pp=document.querySelector('.pp')


plus.addEventListener('click',()=>{
    const count=parseInt(number.innerText)
    console.log(count)
    const a =parseInt(pp.value)
    number.innerText=count+a
} )

minus.addEventListener('click',()=>{
    const count=parseInt(number.innerText)
    console.log(count)
    const a =parseInt(pp.value)
    number.innerText -=a
} )


reset.addEventListener('click',()=>{
    const count=parseInt(number.innerText)
    number.innerText=0
} )

