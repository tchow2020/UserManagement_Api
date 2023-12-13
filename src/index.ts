import express, { request, response } from "express";
import { usersRoutesTest } from "./routes/teste"
import { usersRoutes } from "./routes/users.routes"; 

const app = express();

app.use(express.json());

app.use("/users", usersRoutes); 

app.use("/test", usersRoutesTest)
    

export { app };
