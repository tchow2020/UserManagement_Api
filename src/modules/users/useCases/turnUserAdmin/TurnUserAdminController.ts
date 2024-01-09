import { Request, Response } from "express";
import { FormatDate } from "utils";
import { TurnUserAdminUseCase } from "./TurnUserAdminUseCase";

class TurnUserAdminController {
  constructor(private turnUserAdminUseCase: TurnUserAdminUseCase) {}

  handle(request: Request, response: Response): Response {
     const { user_id } = request.params;
     
     this.turnUserAdminUseCase.execute({user_id})

    return response.status(200).send()
  }
}

export { TurnUserAdminController };
