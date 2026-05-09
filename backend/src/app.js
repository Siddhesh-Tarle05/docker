import express from 'express';
const app =express();
import morgan from 'morgan';

app.use(morgan('dev'));
app.use(express.static('public')) 
app.get('/', (req, res) => {
    res.json({ message: 'Hello World!' });
});
app.get('/api/data', (req, res) => {
    res.json({ data: 'This is some data from the backend!' });
});
app.get('/api/users', (req, res) => {
    res.json({ users: [
        {
            id: 1,
            name: 'John Doe',
            email: 'abc@gmail.com'
        },
        {
        id: 2,
        name: 'Jane Doe',
        email: 'ahn@gmail.com'
    },
    {
        id:3,
        name:"sid",
        email:"anuiu@gmail.com"
    }
    ] })
});
app.get('*name',(req,res)=>{
    res.sendFile("public/index.html",{root:__dirname});
})

export default app