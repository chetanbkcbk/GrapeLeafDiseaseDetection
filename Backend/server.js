const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;
const MLservices = require('./services/ML_Service/Ml.js');
const FileHandlerRouter = require('./services/FileHandling_Service/FileHandler.js');
app.use(cors());

app.get('/', (req, res) =>{
    console.log("Getting request")
    res.json({
        'info': 'Welcome the application'
    })

})

app.use('/predictor',MLservices);
app.use('/saveImage',FileHandlerRouter);

app.listen(port,()=>{

    console.log(`Plant disease prediction backend listening on port : ${port}`)

})