//creating key-value pair
let mob={brand:"samsung",color:"black"}
console.log(mob)

//add item
mob.price=25000
console.log(mob)

//display the selected item
console.log(mob.brand)

//deleting the element
delete mob.color
console.log(mob);

//FUNCTION AND OBJECT CREATION
let movies=[
    {mname:"kantara",rating:9.0,genre:"Devotional"},
    {mname:"24",rating:9.2,genre:"fictional/romance"},
    {mname:"bahubali",rating:9.5,genre:"Historical"}
]
console.log(movies);

//foreach function
movies.forEach((mov)=>
(
    console.log( "Movie Name:"+mov.mname +"  Genre:" + mov.genre)
));