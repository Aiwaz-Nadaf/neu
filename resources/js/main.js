/**
 * 1. OS API: Get System Information
 * Fetches the Operating System name and version using the computer namespace.
 */
async function showSystemInfo() {
    try {
        const info = await Neutralino.computer.getOSInfo();
        const displayArea = document.getElementById('info');
        displayArea.innerHTML = `
            <strong>Operating System:</strong> ${info.name} <br>
            <strong>Version:</strong> ${info.version} <br>
            <strong>Description:</strong> ${info.description}
        `;
    } catch (err) {
        console.error("OS Info Error:", err);
    }
}

/**
 * 2. Clipboard API: Copy Text
 * Writes the displayed system info into the system's clipboard.
 */
async function copyToClipboard() {
    try {
        const infoText = document.getElementById('info').innerText;
        await Neutralino.clipboard.writeText(infoText);
        
        // Native notification for feedback
        await Neutralino.os.showNotification("Success", "System info copied to clipboard!", "INFO");
    } catch (err) {
        console.error("Clipboard Error:", err);
    }
}

/**
 * 3. Filesystem API: Write File
 * Creates a text file named 'system_report.txt' in the app directory with RAM info.
 */
async function exportLogFile() {
    try {
        const ram = await Neutralino.computer.getMemoryInfo();
        const info = await Neutralino.computer.getOSInfo();
        
        const content = `--- Neutralinojs System Report ---\n` +
                        `Generated on: ${new Date().toLocaleString()}\n` +
                        `OS: ${info.name}\n` +
                        `RAM Total: ${ram.physical.total} bytes\n` +
                        `RAM Available: ${ram.physical.available} bytes\n`;

        // Native API call to write the file
        await Neutralino.filesystem.writeFile(`${NL_CWD}/system_report.txt`, content);
        
        await Neutralino.os.showMessageBox("File Exported", "The report has been saved to system_report.txt", "OK", "INFO");
    } catch (err) {
        // If it fails, it's likely due to missing nativeAllowList permissions
        await Neutralino.os.showMessageBox("Error", "Check neutralino.config.json permissions for filesystem.*", "OK", "ERROR");
    }
}

/**
 * Standard Neutralino Event Handlers
 */
function onWindowClose() {
    Neutralino.app.exit();
}

// Initialization
Neutralino.init();

// Register the close event
Neutralino.events.on("windowClose", onWindowClose);

// Load the info on startup
showSystemInfo();