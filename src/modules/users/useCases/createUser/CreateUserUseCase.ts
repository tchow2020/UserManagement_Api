import { User } from "../../model/User";
import { IUsersRepository } from "../../repositories/IUsersRepository";

interface IRequest {
  name: string;
  email: string;
}

class CreateUserUseCase {
  constructor(private usersRepository: IUsersRepository) {}

  execute({ email, name }: IRequest): User {
      const useralreadyexist = this.usersRepository.findByEmail(email);

      if (useralreadyexist) {
        throw new Error("email already exists!" ) ;
     }
   
    this.usersRepository.create({ name, email });

    return useralreadyexist

  }
}

export { CreateUserUseCase };
