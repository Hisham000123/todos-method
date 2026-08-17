// async function PostData() {
//     try{
//          let data = await fetch("https://jsonplaceholder.typicode.com/todos", {
//         method: "POST",
//         headers: {
//             "content-type": "application/json"
//         },
//         body: JSON.stringify({
//             "userId": 1,
           
//             "title": "leetcode practice daily",
//             "completed": true
//         })


//     })
    
//       let res = await data.json()
//       console.log(res)
// } catch(err){
//     console.log(err)
// }

// }
// PostData()





// async function Getdata() {

//     try{
//   let data = await fetch("https://jsonplaceholder.typicode.com/todos/2")
//     let res= await data.json()
//     console.log(res)
//     }catch(err){
//         console.log(err)
//     }
  
    
// }
// Getdata()


// async function PutData() {
//     try{
//          let data = await fetch("https://jsonplaceholder.typicode.com/todos/4", {
//         method: "PUT",
//         headers: {
//             "content-type": "application/json"
//         },
//         body: JSON.stringify({
//             "userId": 1,
           
//             "title": "wake up early",
//             "completed": false
//         })


//     })
    
//       let res = await data.json()
//       console.log(res)
// } catch(err){
//     console.log(err)
// }

// }
// PutData()

// async function PatchData() {
//     try{
//          let data = await fetch("https://jsonplaceholder.typicode.com/todos/9", {
//         method: "PATCH",
//         headers: {
//             "content-type": "application/json"
//         },
//         body: JSON.stringify({
          
//          "title": "change the routine",
            
//         })


//     })
    
//       let res = await data.json()
//       console.log(res)
// } catch(err){
//     console.log(err)
// }

// }
// PatchData()


async function Deletedata() {

    try{
  let data = await fetch("https://jsonplaceholder.typicode.com/todos/7")
    let res= await data.json()
    console.log("deleted succesfully")
    }catch(err){
        console.log(err)
    }
  
    
}
Deletedata()


