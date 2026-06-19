from tensorflow.keras.models import load_model
import numpy as np

model = load_model("digit_model.h5")

print("Model loaded")

# fake MNIST-like input
x = np.random.rand(1,28,28,1)

print(model.predict(x))