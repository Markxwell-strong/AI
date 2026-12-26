
import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { X, Check, ZoomIn, ZoomOut } from "lucide-react";
import "./ImageCropper.css";

const ratios = [
  { name: "Free", value: 0 },
  { name: "16:9", value: 16 / 9 },
  { name: "16:10", value: 16 / 10 },
  { name: "4:3", value: 4 / 3 },
  { name: "1:1", value: 1 }
];

function createImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Failed to load image."));

    image.src = url;
  });
}

async function getCroppedImage(imageSrc, pixelCrop) {
  const image = await createImage(imageSrc);

  const x = Math.max(0, Math.round(Number(pixelCrop.x)));
  const y = Math.max(0, Math.round(Number(pixelCrop.y)));

  const width = Math.min(
    Math.round(Number(pixelCrop.width)),
    image.naturalWidth - x
  );

  const height = Math.min(
    Math.round(Number(pixelCrop.height)),
    image.naturalHeight - y
  );

  if (
    !Number.isFinite(x) ||
    !Number.isFinite(y) ||
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0
  ) {
    throw new Error("Invalid crop dimensions.");
  }

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Could not create canvas context.");
  }

  canvas.width = width;
  canvas.height = height;

  context.drawImage(
    image,
    x,
    y,
    width,
    height,
    0,
    0,
    width,
    height
  );

  return canvas.toDataURL("image/jpeg", 0.92);
}

export default function ImageCropper({ image, onCancel, onApply }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspect, setAspect] = useState(16 / 9);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [applying, setApplying] = useState(false);

  const onCropComplete = useCallback((_, pixels) => {
    setCroppedAreaPixels(pixels);
  }, []);

  const applyCrop = async () => {
    if (!croppedAreaPixels || applying) {
      return;
    }

    try {
      setApplying(true);

      const croppedImage = await getCroppedImage(
        image,
        croppedAreaPixels
      );

      onApply(croppedImage);
    } catch (error) {
      console.error("Crop error:", error);
      alert(`Failed to apply wallpaper: ${error.message}`);
    } finally {
      setApplying(false);
    }
  };

  return (
    <div className="crop-modal">
      <div className="crop-editor glass">
        <div className="crop-header">
          <div>
            <h2>Wallpaper Studio</h2>
            <p>Adjust your image to fit your workspace.</p>
          </div>

          <button onClick={onCancel} className="crop-close">
            <X size={20} />
          </button>
        </div>

        <div className="crop-container">
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            aspect={aspect || undefined}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
        </div>

        <div className="crop-controls">
          <div className="crop-control-heading">
            <span>Zoom</span>
            <span>{zoom.toFixed(1)}x</span>
          </div>

          <div className="zoom-control">
            <ZoomOut size={17} />

            <input
              type="range"
              min="1"
              max="3"
              step="0.1"
              value={zoom}
              onChange={(event) =>
                setZoom(Number(event.target.value))
              }
            />

            <ZoomIn size={17} />
          </div>

          <div className="crop-control-heading">
            <span>Aspect ratio</span>
          </div>

          <div className="ratio-options">
            {ratios.map((ratio) => (
              <button
                key={ratio.name}
                className={
                  aspect === ratio.value ? "ratio-active" : ""
                }
                onClick={() => setAspect(ratio.value)}
              >
                {ratio.name}
              </button>
            ))}
          </div>
        </div>

        <div className="crop-footer">
          <button
            className="crop-cancel"
            onClick={onCancel}
            disabled={applying}
          >
            Cancel
          </button>

          <button
            className="crop-apply"
            onClick={applyCrop}
            disabled={applying}
          >
            <Check size={17} />
            {applying ? "Applying..." : "Apply wallpaper"}
          </button>
        </div>
      </div>
    </div>
  );
}
