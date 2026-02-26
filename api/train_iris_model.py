import pickle
from pathlib import Path

from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression


def main() -> None:
  """Train a fresh iris classifier and save it as iris_model.pkl."""
  X, y = load_iris(return_X_y=True)

  # Simple multinomial logistic regression is enough for the iris dataset.
  clf = LogisticRegression(max_iter=200, multi_class="auto")
  clf.fit(X, y)

  model_path = Path(__file__).with_name("iris_model.pkl")
  with model_path.open("wb") as f:
    pickle.dump(clf, f)

  print(f"Saved trained model to {model_path}")


if __name__ == "__main__":
  main()

