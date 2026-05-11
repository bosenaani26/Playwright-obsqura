import{test,expect} from '@playwright/test'
test('Get request fetch users',async({request})=>{
const response=await request.get('https://jsonplaceholder.typicode.com/users')
expect(response.ok()).toBeTruthy()
const body=await response.json()
console.log(body)
expect(body.length).toBeGreaterThan(0)
})

test('Post request fetch users',async({request})=>{
const response=await request.post('https://jsonplaceholder.typicode.com/users',{
data: {
    name:'bosena',
    email:'bosena@gmail.com'
}
})
expect(response.status()).toBe(201)
const responsebody=await response.json()
console.log(responsebody)
})

test('Patch request fetch users',async({request})=>{
const response=await request.patch('https://jsonplaceholder.typicode.com/users/11',{
data: {
    email:'bosenaa1@gmail.com'
}
})
expect(response.status()).toBe(200)
})


test('Put request entire update',async({request})=>{
const response=await request.put('https://jsonplaceholder.typicode.com/users/5',{
data: {
     "id": 11,
    "name": "Chelsey Dietrichs",
    "username": "Kamrens",
    "email": "Lucio_Hettinger@annie.ca",
    "address": {
      "street": "Skiles Walks",
      "suite": "Suite 351",
      "city": "Roscoeview",
      "zipcode": "33263",
      "geo": {
        "lat": "-31.8129",
        "lng": "62.5342"
      }
      },
    "phone": "(254)954-1289",
    "website": "demarco.info",
    "company": {
      "name": "Keebler LLC",
      "catchPhrase": "User-centric fault-tolerant solution",
      "bs": "revolutionize end-to-end systems"
    }
}
})
expect(response.status()).toBe(200)
})


test.only('Delete entire user update', async({request})=>{
    const response=await request.delete('https://jsonplaceholder.typicode.com/users/11', {

        

    })


    expect(response.status()).toBe(200)

})