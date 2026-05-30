// 1) დავალება
async function fetchWithRetry() {
    const url = "https://jsonplaceholde.typicode.com/posts"
    const maxRetries = 5

    for (let i = 1; i <= maxRetries; i++) {
        try {
            console.log("მცდელობა " + i)
            
            const resp = await fetch(url)
            const data = await resp.json()
            
            console.log(data)
            return 
            
        } catch (error) {
            console.log("მცდელობა " + i + " ჩაიშალა")
            
            if (i === maxRetries) {
                console.log("5-ვე მცდელობა ჩაიშალა!")
            }
        }
    }
}
fetchWithRetry()

// 2) დავალება
async function getFastestUser() {
    const link1 = 'https://dummyjson.com/users'
    const link2 = 'https://jsonplaceholder.typicode.com/users'

    try {
        const resp = await Promise.race([
            fetch(link1),
            fetch(link2)
        ])

        const data = await resp.json()
        console.log(data)
        
    } catch (error) {
        console.log(error)
    }
}
getFastestUser()

// 3) დავალება
async function filterProductsByPrice() {
    try {
        const resp = await fetch('https://dummyjson.com/products')
        const data = await resp.json()
        
        const allProducts = data.products

        const filtered = allProducts.filter(function(item) {
            return item.price > 10
        })

        console.log(filtered)

    } catch (error) {
        console.log(error)
    }
}
filterProductsByPrice()

// 4) დავალება
async function getDevelopersInfo() {
    const url = 'https://dummyjson.com/users'

    try {
        const resp = await fetch(url)
        const data = await resp.json()
        
        const PrincessUsers = data.users

        const developers = PrincessUsers.filter(function(user) {
            return user.company.title === "Web Developer"
        })

        const result = developers.map(function(user) {
            return {
                firstName: user.firstName,
                lastName: user.lastName,
                city: user.address.city,
                email: user.email,
                phone: user.phone
            }
        })

        console.log(result)

    } catch (error) {
        console.log(error)
    }
}
getDevelopersInfo()

// 5) დავალება
async function fetchAllApis() {
    try {
        const resp = await Promise.all([
            fetch("https://dummyjson.com/recipes"),
            fetch("https://dummyjson.com/comments"),
            fetch("https://dummyjson.com/todos"),
            fetch("https://dummyjson.com/quotes")
        ])

        const recipes = await resp[0].json()
        const comments = await resp[1].json()
        const todos = await resp[2].json()
        const quotes = await resp[3].json()

        console.log(recipes)
        console.log(comments)
        console.log(todos)
        console.log(quotes)

    } catch (error) {
        console.log(error)
    }
}
fetchAllApis()