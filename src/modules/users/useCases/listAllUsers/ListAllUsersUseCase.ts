import { User } from "../../model/User";
import { IUsersRepository } from "../../repositories/IUsersRepository";
import { FormatDate } from "../../../../utils/index";

interface IRequest {
  user_id: string;
}

class ListAllUsersUseCase {
  private formatDate = new FormatDate();

  constructor(private usersRepository: IUsersRepository) {}

  execute({ user_id }: IRequest): User[] {
    const user = this.usersRepository.findById(user_id)
    const users =  this.usersRepository.list();

    if (!user) {
      throw new Error("User not found!")
    }

    if (user.admin != true){
      throw new Error("This user must be admin!")
    }

    return users

  }
}

export { ListAllUsersUseCase };
