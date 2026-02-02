function updateCICD() {
    const status = ["Running", "Success", "Failed", "Pending"];
    let randomStatus = status[Math.floor(Math.random() * status.length)];
    document.getElementById("cicd-status").innerText = randomStatus;
}

function updateCPU() {
    let load = Math.floor(Math.random() * 100);
    document.getElementById("cpu-load").innerText = load + "%";
}

function deploy() {
    document.getElementById("deploy-msg").innerText = "Deploying...";
    
    setTimeout(() => {
        document.getElementById("deploy-msg").innerText = "Deployment Completed ✔";
    }, 2000);
}
