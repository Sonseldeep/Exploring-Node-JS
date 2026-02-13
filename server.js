const app = require("./src/app")
const connectDb = require("./src/database/db")

const PORT = 5001;

connectDb();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});