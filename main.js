const API_KEY = "58|LmdLOrSyprVtGgmQR1KWyMMAmaniX9HcJqRYUy6nd617981b";
const API_URL =
  "https://openwebcamdb.com/api/v1/webcams?country_code=FI&per_page=5";

const container = document.getElementById("cameras");

function createCameraElement(cam) {
  const div = document.createElement("div");
  div.className = "camera";

  const title = document.createElement("h2");
  title.textContent = cam.title || cam.name || "Unnamed camera";
  div.appendChild(title);

  const id = document.createElement("p");
  id.innerHTML = `<span class="label">Camera ID:</span> ${cam.id}`;
  div.appendChild(id);

  let imageUrl =
    cam?.image?.current?.url || cam?.image_url || cam?.snapshot || cam?.url;

  if (imageUrl) {
    const img = document.createElement("img");
    img.src = imageUrl;
    img.alt = title.textContent;
    div.appendChild(img);
  }

  let embedUrl =
    cam?.player?.live?.embed || cam?.player?.day?.embed || cam?.embed || cam?.stream_url;

  if (embedUrl) {
    const wrapper = document.createElement("div");
    wrapper.className = "embed-wrapper";

    const iframe = document.createElement("iframe");
    iframe.src = embedUrl;
    iframe.allowFullscreen = true;
    iframe.setAttribute("allow", "fullscreen");

    wrapper.appendChild(iframe);
    div.appendChild(wrapper);
  }

  const jsonLabel = document.createElement("p");
  jsonLabel.innerHTML = `<span class="label">Full Camera Object:</span>`;
  div.appendChild(jsonLabel);

  const pre = document.createElement("pre");
  pre.textContent = JSON.stringify(cam, null, 2);
  div.appendChild(pre);

  return div;
}

async function loadCameras() {
  try {
    const res = await fetch(API_URL, {
      headers: {
        Authorization: "Bearer " + API_KEY,
      },
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    const webcams = data.webcams || data.data || [];

    container.innerHTML = "";

    if (!Array.isArray(webcams) || webcams.length === 0) {
      container.textContent = "No cameras found.";
      return;
    }

    webcams.forEach((cam) => {
      const el = createCameraElement(cam);
      container.appendChild(el);
    });
  } catch (err) {
    container.textContent = "Error loading cameras: " + err.message;
  }
}

loadCameras();