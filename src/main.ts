import { mongoDB, server } from "./container";
import { FactoryRoute } from "./factory-route";
import { UserRoute } from "./modules/user/infrastructure/adapters/input/routes/user.route";
import { AppServer } from "./server";

(()=>{
    bootstrap();
})()


async function bootstrap() {
    //* Start mongodb
    await mongoDB.connect();

    //* Start server
    server.start();

}