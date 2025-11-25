import express, {Application, Response, Request} from 'express';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());

const PORT = 3000;

app.get('/',(req:Request, res: Response)=>{
    res.send('hello')
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
