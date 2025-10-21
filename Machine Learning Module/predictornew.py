import pickle
from tensorflow.keras.models import load_model
import cv2
from tensorflow.keras.utils import img_to_array
import numpy as np
img_size = tuple((224,224))

#import os
#os.environ["KMP_DUPLICATE_LIB_OK"]="TRUE"
#train_path = './train'
#test_path = './test'
def convert_image_to_array():
    try:
        image = cv2.imread('ip.JPG')
        if image is not None :
            image = cv2.resize(image, img_size)   
            return np.expand_dims(img_to_array(image), axis=0)
        else :
            return np.array([])
    except Exception as e:
        print(f"Error : {e}")
        return None


# input = cv2.imread('ip.JPG')
# img_size = tuple((256,256))
# input = cv2.resize(input,img_size)
##print(input)
input = convert_image_to_array()

model = load_model('./model_good.h5', compile=False)
print(model.summary())
model.compile(loss="binary_crossentropy",optimizer='adam', metrics=["accuracy"])
#print(input.shape)
output = model.predict(input)
print(output[0])
pclassind = np.argmax(output)
#print(pclassind)
classes = ["Black Rot","Common Rust","ESCA","Gray Leaf Spot","Healthy","Leaf Blight"]
#print(len(classes))
print("Predicted Class:", classes[pclassind])