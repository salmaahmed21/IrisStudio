import pickle

import flask
from flask import request
from flask_cors import CORS
from sklearn.linear_model import LogisticRegression

app = flask.Flask(__name__)

# Enable Cross-Origin Resource Sharing so the browser-based
# React frontend can call this API from a different origin.
CORS(app)

# Load our trained model from a file we created earlier
with open("iris_model.pkl", "rb") as file:
    model = pickle.load(file)


@app.route("/predict", methods=["POST"])
def predict():
    # grab a set of iris features from the request's body
    payload = request.get_json(silent=True) or {}
    feature_array = payload.get("feature_array")

    if not isinstance(feature_array, (list, tuple)) or len(feature_array) != 4:
        return flask.jsonify(
            {
                "error": "feature_array must be a list of 4 numeric values "
                "[sepal_length, sepal_width, petal_length, petal_width]"
            }
        ), 400

    # model returns a list of predictions for the input array
    prediction = model.predict([feature_array]).tolist()

    # preparing a response object and storing the model's predictions
    response = {"prediction": prediction}

    # sending our response object back as json
    return flask.jsonify(response)


# script initialization
if __name__ == "__main__":
    app.run(debug=True, port="5000", host="0.0.0.0")
