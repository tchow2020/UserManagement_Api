import { User } from "../../model/User";
import { IUsersRepository, ICreateUserDTO } from "../IUsersRepository";
import { FormatDate } from "utils";

class UsersRepository implements IUsersRepository {
  
  private users: User[];

  private static INSTANCE: UsersRepository;

  private constructor() {
    this.users = [];
  }

  public static getInstance(): UsersRepository {
    if (!UsersRepository.INSTANCE) {
      UsersRepository.INSTANCE = new UsersRepository();
    }

    return UsersRepository.INSTANCE;
  }

  create({ name, email }: ICreateUserDTO): User {
    const user = new User();

    Object.assign(user, {
      name,
      email,
      admin: false,
      created_at: new Date(),
      updated_at: null,
    });
    console.log(user);
    this.users.push(user);

    return user;
  }

  findById(id: string): User | undefined {
    const user = this.users.find((user) => user.id === id);

    return user;
  }

  findByEmail(email: string): User | undefined {
    const user = this.users.find((user) => user.email === email);

    return user;
  }
  
  turnAdmin(receivedUser: User): User {    
    receivedUser.admin = true;

    receivedUser.updated_at = new Date

    console.log(receivedUser.updated_at)

    return receivedUser;
  }

    list(): User[] {
      console.log(this.users)

      return this.users

    }
}

export { UsersRepository };
