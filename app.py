from flask import Flask, render_template, request, jsonify
from tensorflow.keras.models import load_model
from PIL import Image
import numpy as np
import base64
import io

app = Flask(__name__)

model = load_model("digit_model.h5")


@app.route('/')
def home():
    return render_template("index.html")


@app.route('/predict', methods=['POST'])
def predict():
    data = request.json['image']

    image_data = data.split(',')[1]

    image = Image.open(io.BytesIO(base64.b64decode(image_data)))

    image = image.convert('L')

    img = np.array(image)

    # invert (MNIST style)
    img = 255 - img

    img = Image.fromarray(img)
    img = img.resize((28, 28))
    img = np.array(img)

    # normalize
    img = img / 255.0

    img = img.reshape(1, 28, 28, 1)

    # DEBUG (safe)
    print("SUM:", np.sum(img))
    print("MAX:", np.max(img))
    print("MEAN:", np.mean(img))

    Image.fromarray((img[0] * 255).astype('uint8').reshape(28, 28)).save("debug.png")

    prediction = model.predict(img, verbose=0)

    print("Prediction probabilities:", prediction)

    digit = np.argmax(prediction)
    confidence = np.max(prediction)

    print("Digit:", digit, "Confidence:", confidence)
    return jsonify({"digit": int(digit), "confidence": float(confidence)})


if __name__ == "__main__":
    app.run(debug=True)