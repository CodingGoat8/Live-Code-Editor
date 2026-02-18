
// yeha hum html se elements render kr rehe hai
const html = document.querySelector("#html");
const css = document.querySelector("#css");
const js = document.querySelector("#js");
const preview = document.querySelector("#preview");


function updatePreview() {
    const code = `
    ${html.value}
    <style>${css.value}</style>
    <script>${js.value}<\/script>
    
    `;

    preview.contentDocument.open();
    preview.contentDocument.write(code);
    preview.contentDocument.close();
}


html.addEventListener('keyup', updatePreview);
css.addEventListener('keyup', updatePreview);
js.addEventListener('keyup', updatePreview);


updatePreview();















