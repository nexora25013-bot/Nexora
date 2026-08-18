const messageScreen = document.getElementById("messageScreen");
const finalScreen = document.getElementById("finalScreen");
const hackerMessage = document.getElementById("hackerMessage");
const warningScreen = document.getElementById("warningScreen");
const accountScreen = document.getElementById("accountScreen");
const revealButton = document.getElementById("revealButton");
const fakePassword = document.getElementById("fakePassword");
const transferScreen = document.getElementById("transferScreen");
const transferBar = document.getElementById("transferBar");
const transferPercentage = document.getElementById("transferPercentage");
const transferText = document.getElementById("transferText");

const loaderBar = document.getElementById("loaderBar");
const percentage = document.getElementById("percentage");
const terminalText = document.getElementById("terminalText");

const loadingScreen = document.getElementById("loadingScreen");
const scanScreen = document.getElementById("scanScreen");
const scanText = document.getElementById("scanText");
const scanList = document.getElementById("scanList");

let progress = 0;

// 1 second pause
setTimeout(() => {

    terminalText.textContent = "Loading data...";

    const loading = setInterval(() => {

        progress++;

        loaderBar.style.width = progress + "%";
        percentage.textContent = progress + "%";

        if (progress >= 100) {

            clearInterval(loading);

            terminalText.textContent = "DATA LOADED ✓";

            // Small pause after 100%
            setTimeout(() => {

                loadingScreen.classList.remove("active");
                scanScreen.classList.add("active");

                startScan();

            }, 1000);
        }

    }, 30);

}, 1000);


// SYSTEM SCAN
function startScan() {

    const messages = [
        "Scanning directories...",
        "Analyzing system files...",
        "Collecting documents...",
        "Scanning photos...",
        "Checking system activity...",
        "Preparing data transfer..."
    ];

    const fakeFiles = [
        "document_01.simulated",
        "photos_archive.simulated",
        "notes_backup.simulated",
        "project_files.simulated",
        "media_cache.simulated",
        "system_data.simulated",
        "personal_data.simulated",
        "backup_archive.simulated"
    ];

    let messageIndex = 0;
    let fileIndex = 0;

    scanText.textContent = messages[messageIndex];

    const scanInterval = setInterval(() => {

        messageIndex++;

        if (messageIndex < messages.length) {
            scanText.textContent = messages[messageIndex];
        }

    }, 700);


    const fileInterval = setInterval(() => {

        if (fileIndex < fakeFiles.length) {

            const line = document.createElement("div");

            line.className = "scan-line";
            line.textContent = "> " + fakeFiles[fileIndex] + " [SIMULATED]";

            scanList.appendChild(line);

            fileIndex++;

        } else {

            clearInterval(fileInterval);
            clearInterval(scanInterval);

            scanText.textContent = "SIMULATED SCAN COMPLETE ✓";

            setTimeout(() => {

    scanScreen.classList.remove("active");
    transferScreen.classList.add("active");

    startTransfer();

}, 1000);

        }

    }, 250);
}

function startTransfer() {

    let transferProgress = 0;

    transferText.textContent = "DATA TRANSFERRING...";

    const transfer = setInterval(() => {

        transferProgress++;

        transferBar.style.width = transferProgress + "%";
        transferPercentage.textContent = transferProgress + "%";

        if (transferProgress >= 100) {

            clearInterval(transfer);

            transferText.textContent =
                "SIMULATED TRANSFER COMPLETE ✓";

            setTimeout(() => {

                transferScreen.classList.remove("active");
                warningScreen.classList.add("active");

                setTimeout(() => {

    warningScreen.classList.remove("active");
    accountScreen.classList.add("active");

}, 4000);

            }, 1200);
        }

    }, 35);
}

revealButton.addEventListener("click", () => {

    fakePassword.textContent = "PRANK_PASSWORD_123";

    revealButton.textContent = "REVEALED ✓";

    setTimeout(() => {

        accountScreen.classList.remove("active");
        messageScreen.classList.add("active");

        startHackerMessage();

    }, 1800);

});

function startHackerMessage() {

    const message =
        "Your device has been compromised... " +
        "Accessing your activities... " +
        "This connection is being monitored...";

    let index = 0;

    hackerMessage.textContent = "";

    const typing = setInterval(() => {

        hackerMessage.textContent += message[index];

        index++;

        if (index >= message.length) {

            clearInterval(typing);

            setTimeout(() => {

                messageScreen.classList.remove("active");
                finalScreen.classList.add("active");

            }, 1800);
        }

    }, 45);
}

