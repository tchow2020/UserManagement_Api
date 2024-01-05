import { User } from "../../model/User";
import { IUsersRepository } from "../../repositories/IUsersRepository";

interface IRequest {
  user_id: string;
}

class TurnUserAdminUseCase {
  constructor(private usersRepository: IUsersRepository) {}

  execute({ user_id }: IRequest): User {
    // console.log(`UseCase: ${user_id}`);
    const user = this.usersRepository.findById(user_id);

    if(!user) {
      throw new Error("User not found");
    }

    if(user.admin == true) {
      return 
    }

    this.usersRepository.turnAdmin(user)

    return user

  }
}

export { TurnUserAdminUseCase };
