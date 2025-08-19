let users = [
    {
        name: "Tursunai",
        age: 15
    },
    {
        name: "Kutman",
        age: 12,
    },
    {
        name: "Erabat",
        age: 16,
    }
]
let result = document.querySelector(".result")
result.innerHTML = users.map((item) => {
    return `<div>
    <p>${item.name}</p>
    <p>${item.age}</p>
    </div>`
})

let product = document.querySelector(".product")

let ahmet = {
    title: "Banana",
    price: 150,
    color: "yellow",
    year: 2
}
product.innerHTML = `<div>
<p>${ahmet.title}</p>
<p>${ahmet.price}</p>
<p>${ahmet.color}</p>
<p>${ahmet.year}</p>
</div>`

// =================    API   ==============

let box = document.querySelector(".box")
// avatar, email, name, role
function getUser() {
    fetch("https://api.escuelajs.co/api/v1/users/").then((response) => {
        // console.log(response)
        return response.json()
    }).then((user) => {
        console.log(user)
        box.innerHTML = user.map((item) => {
            return `
            <div class="user">
            <p>Имя человека:${item.name}</p>
            <p>Профессия:${item.role}</p>
            <p>эмайл:${item.email}</p>
            <p>Пароль:${item.password}</p>
            <img src="${item.avatar}"/>
            </div>`
        })
    })
}
getUser()

let film = document.querySelector(".film")
function getFilms() {
    fetch("https://ghibliapi.vercel.app/films").then((response) => {
        // console.log(response)
        return response.json()
    }).then((film) => {
    console.log(film)
        box.innerHTML = film.map((item) => {
            return `
            <div class="film">
            <p>Режиссёр: ${item.director}</p>
            <p>Продюсер: ${item.producer}</p>
            <p>Дата выхода: ${item.release_date}</p>
            <p>Длительность: ${item.running_time}</p>
            <p>Рейтинг: ${item.rt_score}</p>
            <img src="${item.image}"/>
            </div>`
        }).join("")
    })
}
getFilms()