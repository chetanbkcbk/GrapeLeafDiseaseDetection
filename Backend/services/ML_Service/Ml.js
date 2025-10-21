
const json = require('body-parser/lib/types/json');
const express = require('express');
const MLrouter = express.Router();
const { PythonShell } = require("python-shell");

MLrouter.get('/', (req, res) => {


    console.log("Coming to ML router")

    DataAugmentation().then(() => {
        //console.log(status);
        console.log("Predicting Disease...")
        PredictDisease().then((result) => {
            //console.log(result);
            ProcessResult(result).then((result) => {
                console.log(result);
                res.json(result)
            }).catch((error) => {

                console.log(error);

            })
        })

    }).catch(err => {
        console.log(err);
    })



});

function ProcessResult(result) {

    return new Promise((resolve, reject) =>{
        try {
            // The result from python-shell is an array of strings.
            // The JSON output will be the first and only line.
            const jsonString = result[0];
            const predictionObject = JSON.parse(jsonString);
            // The frontend expects a stringified JSON, so we stringify it again with pretty printing
            resolve(JSON.stringify(predictionObject, null, 2));
        } catch (error) {
            console.log("Error parsing JSON from Python script:", error);
            reject('Problem in Maching Learning Module');
        }
    })



}

function DataAugmentation() {

    const path = '..\\Machine Learning Module\\DataAugmentation.py';
    const pypath = process.env.PYTHON_PATH;
    if (!pypath) {
        return Promise.reject(new Error('PYTHON_PATH environment variable is not set.'));
    }

    return new Promise((resolve, reject) => {

        PythonShell.run(path, {
            pythonPath: pypath
        }).then((result) => {
            console.log("Augmentation completed successfully");

            resolve();


        }, err => {
            console.log(err);
            reject()
            //return false;
        })
    })




}

function PredictDisease() {

    const scriptPath = '..\\Machine Learning Module\\fake_predictor.py';
    const pypath = process.env.PYTHON_PATH;
    if (!pypath) {
        return Promise.reject(new Error('PYTHON_PATH environment variable is not set.'));
    }

    return new Promise((resolve, reject) => {


        PythonShell.run(scriptPath, {
            pythonPath: pypath
        }).then((result) => {

            resolve(result)
            // console.log(result);
            // return result;

        }, err => {
            reject(err)
            // console.log(err);
        })

    });


}

module.exports = MLrouter