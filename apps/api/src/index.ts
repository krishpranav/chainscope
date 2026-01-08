import { createServer } from "./server";

const PORT = 3000;

createServer().listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});