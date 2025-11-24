import app from "./src/app.js";
import "dotenv/config";
import sequelize from "./src/config/dbConnection.js";

const PORT = process.env.PORT;

app.listen(PORT, async () => {
    console.log(`App Server Running at: http://localhost:${PORT}`);
    try {
        await sequelize.authenticate();
        console.log('Connection database success');
        
    } catch ( error) {
        console.error('Connection database fail', error);
        
    }
}); 