import { useRef, useState } from "react";
import { useApp } from "../context/AppContext";
import { Image, Palette, Upload, Sparkles, RotateCcw } from "lucide-react";
import ImageCropper from "./ImageCropper";
import "./BackgroundCustomizer.css";

const presets = [
  {
    name: "Midnight",
    value: "linear-gradient(135deg, #08090d, #17152d, #101b32)",
  },
  {
    name: "Aurora",
    value: "linear-gradient(135deg, #071b24, #153d46, #301b42)",
  },
  {
    name: "Nebula",
    value: "linear-gradient(135deg, #170b2d, #34205a, #10152e)",
  },
  {
    name: "Obsidian",
    value: "linear-gradient(135deg, #080808, #202020, #111111)",
  },
  {
    name: "Ocean",
    value: "linear-gradient(135deg, #061a35, #123c65, #071526)",
  },
  {
    name: "Sunset",
    value: "linear-gradient(135deg, #30102b, #783d43, #18132d)",
  },
];

export default function BackgroundCustomizer() {
  const { appearance, setAppearance } = useApp();
  const fileInput = useRef(null);
  const [cropImage, setCropImage] = useState(null);

  const updateAppearance = (updates) => {
    setAppearance((current) => ({
      ...current,
      ...updates,
    }));
  };

  const handleUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("Image must be smaller than 10MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setCropImage(reader.result);
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const resetAppearance = () => {
    setAppearance({
      backgroundType: "gradient",
      backgroundValue: presets[0].value,
      glassOpacity: 0.12,
      glassBlur: 24,
      accent: "#6366f1",
    });
  };

  return (
    <>
      <div className="customizer glass">
        <div className="customizer-heading">
          <Sparkles size={20} />
          <div>
            <h3>Appearance Studio</h3>
            <p>Make your workspace yours.</p>
          </div>
        </div>

        <section>
          <h4>
            <Image size={16} /> Background presets
          </h4>

          <div className="preset-grid">
            {presets.map((preset) => (
              <button
                key={preset.name}
                className="preset"
                style={{ background: preset.value }}
                onClick={() =>
                  updateAppearance({
                    backgroundType: "gradient",
                    backgroundValue: preset.value,
                  })
                }
              >
                {preset.name}
              </button>
            ))}
          </div>
        </section>

        <section>
          <h4>
            <Upload size={16} /> Custom wallpaper
          </h4>

          <button
            className="upload-button"
            onClick={() => fileInput.current?.click()}
          >
            <Upload size={18} />
            Upload and crop image
          </button>

          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            hidden
            onChange={handleUpload}
          />
        </section>

        <section>
          <h4>
            <Palette size={16} /> Solid background
          </h4>

          <input
            type="color"
            value={
              appearance.backgroundType === "solid"
                ? appearance.backgroundValue
                : "#08090d"
            }
            onChange={(event) =>
              updateAppearance({
                backgroundType: "solid",
                backgroundValue: event.target.value,
              })
            }
          />
        </section>

        <section>
          <h4>Glass transparency</h4>

          <input
            type="range"
            min="0.04"
            max="0.35"
            step="0.01"
            value={appearance.glassOpacity}
            onChange={(event) =>
              updateAppearance({
                glassOpacity: Number(event.target.value),
              })
            }
          />
        </section>

        <section>
          <h4>Glass blur</h4>

          <input
            type="range"
            min="5"
            max="40"
            value={appearance.glassBlur}
            onChange={(event) =>
              updateAppearance({
                glassBlur: Number(event.target.value),
              })
            }
          />
        </section>

        <section>
          <h4>Accent colour</h4>

          <input
            type="color"
            value={appearance.accent}
            onChange={(event) =>
              updateAppearance({
                accent: event.target.value,
              })
            }
          />
        </section>

        <button className="upload-button" onClick={resetAppearance}>
          <RotateCcw size={16} />
          Reset appearance
        </button>
      </div>

      {cropImage && (
        <ImageCropper
          image={cropImage}
          onCancel={() => setCropImage(null)}
          onApply={(croppedImage) => {
            updateAppearance({
              backgroundType: "image",
              backgroundValue: croppedImage,
            });

            setCropImage(null);
          }}
        />
      )}
    </>
  );
}
