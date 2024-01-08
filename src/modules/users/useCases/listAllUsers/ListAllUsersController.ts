import { Request, Response } from "express";

import { ListAllUsersUseCase } from "./ListAllUsersUseCase";

class ListAllUsersController {
  constructor(private listAllUsersUseCase: ListAllUsersUseCase) {}

  handle(request: Request, response: Response): Response {
    const { user_id }  = request.headers

    console.log(`Controller: ${user_id}`)

    this.listAllUsersUseCase.execute({user_id})

    return response.status(200).json().send()
    // return response.status(200).json({users: user_id})

  }
}

export { ListAllUsersController };
