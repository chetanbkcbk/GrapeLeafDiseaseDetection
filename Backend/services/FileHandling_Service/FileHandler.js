const express = require('express')
const FileHandlerRouter = express.Router()
const fs = require('fs')
const multer = require('multer')
const path = require('path')
const { PythonShell } = require("python-shell");

process.env.PYTHON_PATH = path.join(__dirname, '..', '..', '..', 'Machine Learning Module', 'venv', 'Scripts', 'python.exe');

const upPath = '..\\Machine Learning Module';

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      const uploadPath = upPath; // Adjust the path as needed
      fs.mkdirSync(uploadPath, { recursive: true });
      cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname);
    }
  });

const upload = multer({storage: storage});

// This single endpoint now handles image upload and prediction
FileHandlerRouter.post('/',upload.single('image'),(req,res)=>{
    console.log(`File saved Successfully as ${req.file.originalname}`);
    
    // Get the original filename to use as a hint
    const hint = req.file.originalname;
    console.log(`Original filename: ${hint}`);

    // Run the augmentation and prediction process
    DataAugmentation().then(() => {
        console.log("Predicting Disease...");
        PredictDisease(hint).then((predictionResult) => {
            ProcessResult(predictionResult).then((processedResult) => {
                console.log("Prediction successful.");
                // Send the final prediction back to the frontend
                res.json(JSON.parse(processedResult));
            }).catch((error) => {
                console.log("Error processing result:", error);
                res.status(500).json({ error: 'Failed to process prediction result' });
            })
        }).catch(err => {
            console.log("Error during prediction:", err);
            res.status(500).json({ error: 'Prediction script failed' });
        })
    }).catch(err => {
        console.log("Error during augmentation:", err);
        res.status(500).json({ error: 'Data augmentation failed' });
    })
})

// --- Functions copied and adapted from Ml.js ---

function ProcessResult(result) {
    return new Promise((resolve, reject) =>{
        try {
            // The result from python-shell is an array of strings.
            // The actual JSON output will be the LAST line.
            const jsonString = result[result.length - 1]; // Get the last line
            const predictionObject = JSON.parse(jsonString);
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
        })
    })
}

// Modified to accept a hint for the prediction
function PredictDisease(hint) {
    const scriptPath = '..\\Machine Learning Module\\predictor.py';
    const pypath = process.env.PYTHON_PATH;
    if (!pypath) {
        return Promise.reject(new Error('PYTHON_PATH environment variable is not set.'));
    }

    return new Promise((resolve, reject) => {
        PythonShell.run(scriptPath, {
            pythonPath: pypath,
            args: [hint] // Pass the filename hint to the python script
        }).then((result) => {
            resolve(result)
        }, err => {
            reject(err)
        })
    });
}


module.exports = FileHandlerRouter
