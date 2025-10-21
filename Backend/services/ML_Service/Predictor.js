const { PythonShell } = require("python-shell");


function PredictDisease(){
    
    const scriptPath = '..\\Machine Learning Module\\test_predictor.py';
    const pypath = 'C:\\Users\\DELL\\anaconda3\\envs\\TF\\python.exe'
    PythonShell.run(scriptPath,{
        pythonPath : pypath
    }).then((result)=>{

        console.log(result);

    }, err =>{
        console.log(err);
    })

}


modul.exports = PredictDisease