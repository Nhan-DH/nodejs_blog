
import { engine } from 'express-handlebars';
import path from 'path';     
import { fileURLToPath } from 'url';
import express from 'express';
const app = express()
const port = 3000
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname,'public')));
// Handlebars setup
app.engine('hbs', engine({
  extname: '.hbs',
  // partialsDir: path.join(__dirname, 'resources', 'views', 'partials'),
}))
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname,'resources', 'views'));

app.get('/', (req, res) => {
  //  return res.render('home');
       res.render('news');
})
// 127.0.0.1:3000/users?ids=1,2,3
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`)
})
