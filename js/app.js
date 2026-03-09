document.addEventListener("DOMContentLoaded", function () {
    const target = document.querySelector('#target');
    const uiContainer = document.querySelector('#ui-container');
    const buttonsContainer = document.querySelector('.buttons-container');
    const vcardBtn = document.querySelector('#vcard-btn');
    const elementsContainer = document.querySelector('#elements-container');

    // When the Image Tracking finds the business card
    target.addEventListener("targetFound", event => {
        console.log("Business card tracked!");

        // Show UI container
        uiContainer.classList.remove('hidden');

        // Trigger buttons slide animation
        setTimeout(() => {
            buttonsContainer.classList.add('show');
        }, 150);

        // Trigger 3D element pop-out animation
        elementsContainer.emit('targetFound');
    });

    // When the Image Tracking loses the business card
    target.addEventListener("targetLost", event => {
        console.log("Business card lost.");

        // Hide buttons by removing the 'show' class (slides them out)
        buttonsContainer.classList.remove('show');

        // Hide container after animation finishes
        setTimeout(() => {
            uiContainer.classList.add('hidden');
        }, 800);
    });

    // Handle vCard Generation and Download
    vcardBtn.addEventListener('click', (e) => {
        e.preventDefault();

        // vCard Data Template
        const vCardData = `BEGIN:VCARD
VERSION:3.0
N:Viana;Pabllo;;;
FN:Pabllo Viana
ORG:Digital Designer
TITLE:WebAR Developer & Designer
TEL;TYPE=CELL,VOICE:+5594981318452
URL:https://www.google.com
END:VCARD`;

        // Create a Blob and trigger download
        const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8' });
        const url = URL.createObjectURL(blob);

        const downloadLink = document.createElement('a');
        downloadLink.href = url;
        downloadLink.download = 'Pabllo_Viana_Contact.vcf';

        document.body.appendChild(downloadLink);
        downloadLink.click();

        // Cleanup
        setTimeout(() => {
            document.body.removeChild(downloadLink);
            URL.revokeObjectURL(url);
        }, 100);
    });
});
