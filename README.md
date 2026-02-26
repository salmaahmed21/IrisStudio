# IrisStudio – Iris Species Classification

IrisStudio is a small end‑to‑end machine learning project that combines:

- A **Flask API** exposing a production‑style iris classifier (`scikit-learn` Logistic Regression)
- A **modern React UI** that lets you explore the model interactively via sliders
- A **polished UX** with dark/light themes, session history, and Iris species illustrations

Video Demo: https://drive.google.com/drive/folders/1xrcpYzKbJzQxtYa_iz1rrCW8-Xilx1Cr

---

## 1. Project Overview

The app predicts which Iris species a flower belongs to based on four measurements:

- Sepal length (cm)
- Sepal width (cm)
- Petal length (cm)
- Petal width (cm)

The backend serves a `/predict` endpoint that wraps a trained Logistic Regression model.  
The frontend (IrisStudio UI) calls this API and provides:

- A **landing page** that explains the model and showcases the three Iris classes
- An **interaction page** with sliders, instant feedback, and a **session history** of predictions

---

## 2. Architecture

**Tech stack**

- **Backend**
  - Python, Flask
  - `scikit-learn` (Logistic Regression)
  - `numpy`, `pandas`
- **Frontend**
  - Vite + React
  - Custom CSS (utility‑style classes; no CSS framework dependency)
  - React Router

**High‑level flow**

1. User navigates to `/` (landing) and clicks **“Classify Now”**, which routes to `/app`.
2. On `/app`, the user adjusts four sliders (measurements in cm).
3. Frontend sends a `POST` request to the Flask API’s `/predict` endpoint:
   ```json
   {
     "feature_array": [sepal_length, sepal_width, petal_length, petal_width]
   }
   ```
4. Backend returns the predicted class index (0, 1, or 2) which is mapped to:
   - `Iris Setosa`
   - `Iris Versicolour`
   - `Iris Virginica`
5. The UI shows the result with the corresponding Iris illustration and logs it in **Session history**.

---

## 3. Backend (ML Model & API)

### 3.1 Model training

The model is trained using the classic **Iris dataset** from `sklearn.datasets.load_iris`.

- Features: sepal length, sepal width, petal length, petal width (all in cm)
- Target: 0 (Setosa), 1 (Versicolour), 2 (Virginica)
- Algorithm: **Logistic Regression**

Training script (example):

- `api/train_iris_model.py`
  - Loads the dataset
  - Trains a Logistic Regression classifier
  - Saves the model to disk (e.g. using `joblib`/`pickle`)

### 3.2 API

Main API file:

- `api/api.py`

Key endpoint:

- `POST /predict`
  - **Request body**:
    ```json
    { "feature_array": [sepal_length, sepal_width, petal_length, petal_width] }
    ```
  - **Response**:
    ```json
    { "prediction": [class_index] }
    ```
  - `class_index` is 0, 1, or 2 and is mapped to the human‑readable labels in the frontend.

CORS is enabled so the React frontend (running on a different port) can call the API.

---

## 4. Frontend (IrisStudio UI)

Frontend entry:

- `frontend/src/main.jsx` and `frontend/src/App.jsx`
- Routes:
  - `/` → `Landing.jsx`
  - `/app` → `App.jsx`

### 4.1 Landing page

Implemented in `frontend/src/Landing.jsx`:

- Full‑width hero section introducing **Iris Species Classification**
- Three cards showcasing:
  - Iris Versicolour
  - Iris Setosa
  - Iris Virginica
- “Classify Now” button routing to `/app`
- Global **dark/light theme toggle**

### 4.2 Classification page

Implemented in `frontend/src/App.jsx`:

- **Header bar**
  - Full‑width bar matching the landing page dimensions
  - Logo + app name (`IrisStudio`)
  - “Home” button back to `/`
  - Dark/light theme toggle

- **Two main cards**
  1. **Input Measurements** (left card)
     - Slider‑based input for:
       - Sepal length: **4.3 – 7.9 cm**
       - Sepal width: **2.0 – 4.4 cm**
       - Petal length: **1.0 – 6.9 cm**
       - Petal width: **0.1 – 2.5 cm**
     - Ranges are aligned with the real min/max values in the Iris dataset.
     - Live measurement chips on the right of each label (`5.8 cm`, etc.).
     - Prominent **“Classify Flower”** button with a subtle glow and loading state.
     - “Average inference time” line beneath the button.

  2. **Session history** (right card)
     - Title + count of previous searches.
     - For each prediction:
       - Circular avatar using the class‑specific Iris illustration.
       - Species name.
       - Measurements summary (e.g. `7.8 / 4.2 / 6.1 / 2.4 cm`).

- **Theming**
  - Dark mode: deep gradient backgrounds with neon accents.
  - Light mode: soft light backgrounds for the header and both cards, with adjusted text colors and subtle shadows.
  - The theme toggle syncs with the document root (`.dark`) and page body classes.

---

## 5. What I Implemented on the UI

This fork includes a substantial UI and UX refresh. The key changes I implemented:

- **New IrisStudio brand and layout**
  - Cohesive landing + app layout with a consistent header.
  - Full‑width header bar on the app page.
  - Centered cards container with a fixed max‑width for a focused layout.

- **Slider‑based interaction for the model**
  - Ensured slider ranges match the true Iris dataset min/max values.
  - Added real‑time value chips and min/max labels for clarity.

- **Theme system and visual polish**
  - Implemented dark/light modes for the header, app background, and both cards.
  - Built custom CSS for cards, sliders, buttons, and history items (no heavy CSS framework).
  - Adjusted spacing, typography, and card shadows to match the design of the landing page.

- **Session history UX**
  - Each prediction is logged with:
    - The predicted class.
    - The measurements used for that prediction.
    - A visually distinct avatar using the correct Iris image (Setosa, Versicolour, Virginica).
  - Improved density and readability by tuning font sizes, paddings, and avatar size.



## 6. Getting Started

### 6.1 Prerequisites

- Python 3.10+
- Node.js 18+ and npm or yarn

### 6.2 Backend setup

From the project root:

```bash
cd api

# (optional) create and activate a virtualenv
python -m venv .venv
# Windows:
.venv\Scripts\activate

# install dependencies
pip install -r requirements.txt

# (optional) retrain the model
python train_iris_model.py

# run the API (defaults to http://127.0.0.1:5000)
python api.py
```

### 6.3 Frontend setup

In a separate terminal:

```bash
cd frontend

# install dependencies
npm install

# run the dev server (usually http://localhost:5173)
npm run dev
```

The frontend is currently configured to call the backend at:

```js
const API_BASE_URL = "http://127.0.0.1:5000";
```

If you change the backend URL, update this value in `frontend/src/App.jsx`.

---

## 7. Project Structure

```text
.
├── api/
│   ├── api.py                # Flask app & /predict endpoint
│   ├── train_iris_model.py   # Model training script (Logistic Regression)
│   └── model artifacts       # Saved model files
├── frontend/
│   ├── index.html
│   ├── vite.config.*         # Vite configuration
│   └── src/
│       ├── main.jsx          # Frontend entry
│       ├── Landing.jsx       # Landing page
│       ├── App.jsx           # Classification UI
│       ├── index.css         # Global styles and component classes
│       └── *.png             # Iris species illustrations
└── README.md                 # You are here
```

---

## 8. Credits

- **Original backend project**  
  This project started from **Achilleas Knichelis – `flask_api_python`**  
  `https://github.com/AchilleasKn/flask_api_python`

- **Dataset**  
  - Iris dataset from the **UCI Machine Learning Repository**, accessed via `sklearn.datasets.load_iris`.

- **Libraries**  
  - [Flask](https://flask.palletsprojects.com/)
  - [scikit-learn](https://scikit-learn.org/)
  - [React](https://react.dev/)
  - [Vite](https://vitejs.dev/)

---

## 9. License

This project is a derivative of `flask_api_python` by Achilleas Knichelis.  
Please refer to the original repository for license details and ensure your usage complies with that license.  
If you publish your own fork, keep this credit section and update it with any additional changes you make.

# Model Deployment as API | The Iris Dataset

Deploying a Machine Learning Model as a REST API with Flask

![Iris](https://s3.amazonaws.com/assets.datacamp.com/blog_assets/Machine+Learning+R/iris-machinelearning.png "Iris")


## Data Set Information

This is perhaps the best known database to be found in the pattern recognition literature. The data set contains 3 classes of 50 instances each, where each class refers to a type of iris plant. One class is linearly separable from the other 2; the latter are NOT linearly separable from each other. 

Predicted attribute: class of iris plant. 

## Attribute Information

1. sepal length in cm 
2. sepal width in cm 
3. petal length in cm 
4. petal width in cm 
5. class: 
-- Iris Setosa 
-- Iris Versicolour 
-- Iris Virginica

## Steps
1. Build and train the machine learning model in a Jupyter Notebook (file: _model/Iris_model.ipynb_),
2. save the model in a (pickle) file (file: _api/iris_model.pkl_)
3. create an API application that uses the pre-trained model to generate predictions (file: _api/api.py_),
3. encapsulate the application in a Docker container (file: _api/Dockerfile_),
4. deploy the application to a cloud server.

## Technical Requirements
+ Python 3.4+,
+ Docker,
+ The required Python libraries used can be installed from the included _requirements.txt_ file:


## Running the application locally
### Directly
```bash
# Clone the project
git clone https://github.com/AchilleasKn/flask_api_python.git

# Change Directory
cd flask_api_python/api

# Install pip for Python3
apt install python3-pip

# Install the requirements
pip3 install -r requirements.txt

# Run the script in Python
python3 api.py
```

### On Docker

###### Available images:
- achilleaskn/flask_api_python:latest

This image is based on the python:3.6-jessie official image

[![](https://images.microbadger.com/badges/image/achilleaskn/flask_api_python.svg)](https://microbadger.com/images/achilleaskn/flask_api_python "Get your own image badge on microbadger.com")

- achilleaskn/flask_api_python:alpine.latest

This image is based on Alpine Linux image which is a lightweight version of Linux

[![](https://images.microbadger.com/badges/image/achilleaskn/flask_api_python:alpine.latest.svg)](https://microbadger.com/images/achilleaskn/flask_api_python:alpine.latest "Get your own image badge on microbadger.com")

##### From scratch

```bash
# Clone the project
git clone https://github.com/AchilleasKn/flask_api_python.git

# Change Directory
cd flask_api_python/api

# Build the docker image
docker build -t flask_api .

# For the alpine version run the following
#docker build -f Dockerfile.alpine -t flask_api .

# Run the flask_api image and expose the 5000 port 
docker run -d -p 5000:5000 flask_api

# To see the running containers
docker ps 

# To see the logs of our running container
docker logs <Container ID>
```

##### With Docker Pull
```bash
# Pull the docker image
docker pull achilleaskn/flask_api_python:latest

# For the alpine version run the following
#docker pull achilleaskn/flask_api_python:alpine.latest

# Run the flask_api image and expose the 5000 port 
docker run -d -p 5000:5000 achilleaskn/flask_api_python:latest

# For the alpine version run the following
#docker run -d -p 5000:5000 achilleaskn/flask_api_python:alpine.latest

# To see the running containers
docker ps 

# To see the logs of our running container
docker logs <Container ID>
```

### Testing the application
Once it is running, the API can be queried using HTTP POST requests.
I recommend using [postman](https://www.getpostman.com/) for testing.

URL: `http://0.0.0.0:5000/predict`

- Sample query for "Setosa" type:
```json
{
	"feature_array":[4.9, 2.9, 1.2, 0.3]
}
```

The response should look like this:
```json
{
    "prediction": [
        0
    ]
}
```

- Sample query for "Versicolour" type:
```json
{
	"feature_array":[6.4, 3.2, 4.5, 1.5]
} 
```

The response should look like this:
```json
{
    "prediction": [
        1
    ]
}
```

- Sample query for "Virginica" type:
```json
{
	"feature_array":[6.2, 3.1, 5.3, 2.4]
} 
```

The response should look like this:
```json
{
    "prediction": [
        2
    ]
}
```

### Using the browser UI (React)

A minimal React-based user interface is included in the `frontend` folder. It lets you:

- enter the four iris measurements,
- optionally drag and drop or upload an iris image for visual reference,
- send a request to the running Flask API and view the prediction.

#### Steps

1. **Install backend dependencies (once)**

   ```bash
   cd api
   pip3 install -r requirements.txt
   ```

2. **Start the Flask API**

   ```bash
   cd api
   python3 api.py
   ```

   The server listens on `http://0.0.0.0:5000` (localhost port `5000`).

3. **Open the React UI**

   - Navigate to the `frontend` folder in your file explorer.
   - Double-click `index.html` to open it in your browser (or drag it into a browser window).

4. **Send a prediction**

   - Fill in the four measurement fields (sepal length/width, petal length/width in cm).
   - Optionally drag and drop an iris flower image into the drop area.
   - Click **“Identify flower”**.

   The page will send a `POST` request to:

   ```text
   http://127.0.0.1:5000/predict
   ```

   with a JSON body:

   ```json
   {
     "feature_array": [sepal_length, sepal_width, petal_length, petal_width]
   }
   ```

   The predicted class index from the API is mapped to one of:

   - `Iris Setosa`
   - `Iris Versicolour`
   - `Iris Virginica`

