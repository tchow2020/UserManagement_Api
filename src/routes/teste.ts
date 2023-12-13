import { Router } from "express";

const usersRoutesTest = Router();


usersRoutesTest.post("/", (request, response) => {
    const { name, email } = request.body;
    console.log(name, email);
  
    return response.status(201).json({message:"Passou na rota inicial!"}).send()
    // createUserController.handle(request, response)
  });
  

export { usersRoutesTest }