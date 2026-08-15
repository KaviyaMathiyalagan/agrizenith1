import os
import sys
import tensorflow as tf
import keras


print("=" * 60)
print("        AGRIZENITH CNN MODEL LOADER")
print("=" * 60)

print("TensorFlow:", tf.__version__)
print("Keras:", keras.__version__)


# ---------------------------------------------------------
# MODEL PATH
# ---------------------------------------------------------

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(
    BASE_DIR,
    "model",
    "plant_disease_prediction_model.h5"
)


print("\nModel path:")
print(MODEL_PATH)


# ---------------------------------------------------------
# CHECK MODEL FILE
# ---------------------------------------------------------

if not os.path.exists(MODEL_PATH):

    print("\n❌ MODEL FILE NOT FOUND")
    print("Expected location:")
    print(MODEL_PATH)

    print("\nFiles inside ml_api/model:")

    MODEL_DIR = os.path.join(BASE_DIR, "model")

    if os.path.exists(MODEL_DIR):
        for filename in os.listdir(MODEL_DIR):
            print(" -", filename)
    else:
        print("model folder does not exist.")

    sys.exit(1)


print("\n✓ Model file found")

file_size = os.path.getsize(MODEL_PATH)

print("Model size:", round(file_size / (1024 * 1024), 2), "MB")


# ---------------------------------------------------------
# LOAD MODEL
# ---------------------------------------------------------

print("\nLoading CNN model...")

try:

    model = tf.keras.models.load_model(
        MODEL_PATH,
        compile=False
    )

    print("\n" + "=" * 60)
    print("        MODEL LOADED SUCCESSFULLY")
    print("=" * 60)

    print("\nModel information:")
    print("Input shape :", model.input_shape)
    print("Output shape:", model.output_shape)

    print("\nNumber of layers:", len(model.layers))

    print("\nLayers:")

    for i, layer in enumerate(model.layers):

        print(
            f"{i:3d} | "
            f"{layer.name:30s} | "
            f"{layer.__class__.__name__}"
        )


    # -----------------------------------------------------
    # OUTPUT CLASSES
    # -----------------------------------------------------

    try:

        output_shape = model.output_shape

        if isinstance(output_shape, tuple):

            number_of_classes = output_shape[-1]

            print(
                "\nNumber of output classes:",
                number_of_classes
            )

    except Exception as e:

        print(
            "\nCould not determine number of classes:",
            e
        )


    # -----------------------------------------------------
    # TEST MODEL WITH RANDOM IMAGE
    # -----------------------------------------------------

    print("\nTesting model prediction...")

    input_shape = model.input_shape

    if len(input_shape) == 4:

        height = input_shape[1]
        width = input_shape[2]
        channels = input_shape[3]

        print(
            f"Expected image size: "
            f"{height} x {width} x {channels}"
        )

        import numpy as np

        test_image = np.zeros(
            (1, height, width, channels),
            dtype=np.float32
        )

        prediction = model.predict(
            test_image,
            verbose=0
        )

        print(
            "\nPrediction shape:",
            prediction.shape
        )

        print(
            "Prediction generated successfully."
        )

        predicted_index = int(
            np.argmax(prediction[0])
        )

        confidence = float(
            prediction[0][predicted_index]
        )

        print(
            "Test class index:",
            predicted_index
        )

        print(
            "Test confidence:",
            round(confidence * 100, 2),
            "%"
        )


    print("\n" + "=" * 60)
    print("        CNN MODEL IS READY")
    print("=" * 60)


except Exception as e:

    print("\n" + "=" * 60)
    print("        MODEL LOAD FAILED")
    print("=" * 60)

    print("\nError type:")
    print(type(e).__name__)

    print("\nError message:")
    print(str(e))

    print("\n" + "-" * 60)
    print("IMPORTANT")
    print("-" * 60)

    print(
        "\nIf you see:"
    )

    print(
        "Unrecognized keyword arguments passed to Dense:"
    )

    print(
        "{'quantization_config': None}"
    )

    print(
        "\nthen the .h5 model was saved with a Keras"
    )

    print(
        "configuration that is not directly compatible"
    )

    print(
        "with the currently installed Keras version."
    )

    print(
        "\nThe model file itself has not been modified."
    )

    print(
        "Do NOT delete your .h5 model."
    )

    sys.exit(1)