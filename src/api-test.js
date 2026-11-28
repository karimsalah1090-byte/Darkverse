// fetch("https://dummyjson.com/users")
//     .then((response) => response.json())
//     .then((data) => {
//      console.log(data.users.map((user) => user.firstName))
//     })
//     .catch((error) => console.log(error))

// const result = fetch("https://dummyjson.com/users")
// console.log(result)

// result.then((response) => {
//     if(response.ok) {
//         console.log("Request Successful")
//     } else {
//         console.log("Request Failed")
//     }
// })

// async function getUsers() {
//     return "hello"
// }
// console.log(getUsers())

// async function getUsers() {
//     const result = await fetch("https://dummyjson.com/users")
//     console.log(result)
// }
// getUsers()

// async function getUsers() {
   
//     try {
//     const response = await fetch("https://dummyjson.com/users")
//     if (!response.ok) {
//         throw new Error ("Request Failed")
//     }
//     const data = await response.json()
//         console.log(data.users)
//     } catch (error) {
//         console.log(error)
//     }
// }
// getUsers()

import {getArtists} from "./api/musicapi"

async function testAPI() {
    try {
        const artists = await getArtists("Metallica")
        console.log(artists)
    } catch (error) {
        console.log(error)
    }
}
testAPI()

