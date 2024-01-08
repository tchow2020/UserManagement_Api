import { User } from "../../model/User";
import { IUsersRepository } from "../../repositories/IUsersRepository";

interface IRequest {
  user_id: string;
}

class ListAllUsersUseCase {
  constructor(private usersRepository: IUsersRepository) {}

  execute({ user_id }: IRequest): User[] {
    console.log(`UseCase: ${user_id}`)

    this.usersRepository.list()

    if(this.usersRepository.findById(user_id)) {
      
    }

  }
}

export { ListAllUsersUseCase };
