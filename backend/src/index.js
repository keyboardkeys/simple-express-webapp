import express from 'express';
import http from 'http';
import morgan from 'morgan';
import cors from 'cors';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('tiny'));

app.get('/', (req, res) => {
    res.status(200).type('text/plain').send("Hello World");
});

app.get('/calc', (req, res) => {

    function add(a, b) {
        return a + b;
    }

    function subtract(a, b) {
        return a - b;
    }

    function multiply(a, b) {
        return a * b;
    }

    function division(a, b) {
        return a / b;
    }

    const operations = { "add": add, "subtract": subtract, "multiply": multiply, "divide": division };
    const num_1 = parseInt(req.query.num1);
    const num_2 = parseInt(req.query.num2);
    const user_operation = req.query.operation;
    let result;

    if (isNaN(num_1) || isNaN(num_2))
    {
        return res.status(400).json({ message: 'Either "num1" or "num2" is a number' });
    }

    if (!operations[user_operation])
    {
        return res.status(400).json({ message: 'Operation is not available' });
    }

    result = operations[user_operation](num_1, num_2);
    res.json({ result });

});

app.use((req, res) => {
    res.status(404).type('text/plain').send('Page Not Found');
});

const PORT = 8001;
const httpServer = http.createServer(app);

httpServer.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}/`);
});

// module.exports = httpServer;
export { httpServer };