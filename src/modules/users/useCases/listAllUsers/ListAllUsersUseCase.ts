import { User } from "../../model/User";
import { IUsersRepository } from "../../repositories/IUsersRepository";

interface IRequest {
  user_id: string;
}

class ListAllUsersUseCase {
  constructor(private usersRepository: IUsersRepository) {}

  execute({ user_id }: IRequest): User {
    console.log(`UseCase use_id: ${user_id}`);
    const user = this.usersRepository.findById(user_id)

    if (!user) {
      throw new Error("User not found!")
    }

    if (user.admin != true){
      throw new Error("This user must be admin!")
    }

    return user

  }
}

export { ListAllUsersUseCase };
