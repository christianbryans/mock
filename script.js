function startPhotopea() {
  const fileInput = document.getElementById("motifInput");
  const file = fileInput.files[0];
  if (!file) return alert("Pilih file motif dulu!");

  const reader = new FileReader();
  reader.onload = function () {
    const base64 = reader.result.split(",")[1];

    const templatePSDUrl = "https://yourdomain.com/mockup.psd"; // Ganti dengan URL PSD kamu

    const template = {
      files: [
        { url: templatePSDUrl, name: "mock.psd" },
        { data: base64, name: "motif.png" },
      ],
      script: `
        app.open("mock.psd");
        var smartLayer = app.activeDocument.layers.getByName("MOTIF DISINI");
        smartLayer.smartObject.replaceContents("motif.png");
        app.activeDocument.saveAs("result.png");
        app.activeDocument.close();
      `,
    };

    const iframe = document.createElement("iframe");
    iframe.style = "width:100%;height:800px";
    iframe.src = "https://www.photopea.com#%7B%22files%22:%5B%5D%7D";
    document.body.appendChild(iframe);

    iframe.onload = () => {
      iframe.contentWindow.postMessage(template, "*");
    };
  };
  reader.readAsDataURL(file);
}
