const memoryHierarchy = {
    registers: [0,1],
    cache: [2,3],
    ram: [4,5,6,7],
    disk: [8,9]
};

function accessMemory() {
    const value = parseInt(document.getElementById('memoryRequest').value);
    const output = document.getElementById('output');
    const historyList = document.getElementById('historyList');

    // Reset layers
    document.querySelectorAll('.layer').forEach(layer => layer.classList.remove('active'));

    let layerFound = null;
    let layerName = "";

    if (memoryHierarchy.registers.includes(value)) {
        layerFound = document.getElementById('registers');
        layerName = "Registers";
    } else if (memoryHierarchy.cache.includes(value)) {
        layerFound = document.getElementById('cache');
        layerName = "Cache";
    } else if (memoryHierarchy.ram.includes(value)) {
        layerFound = document.getElementById('ram');
        layerName = "RAM";
    } else if (memoryHierarchy.disk.includes(value)) {
        layerFound = document.getElementById('disk');
        layerName = "Disk";
    } else {
        output.innerText = "Value not found in memory!";
        return;
    }

    // Animate layer
    layerFound.classList.add('active');
    setTimeout(() => layerFound.classList.remove('active'), 1000);

    // Output
    const accessTimes = {Registers: "1 ns", Cache: "5 ns", RAM: "100 ns", Disk: "100,000 ns"};
    output.innerText = `Value ${value} found in ${layerName} (Access Time: ${accessTimes[layerName]})`;

    // Add to history
    const li = document.createElement("li");
    const timestamp = new Date().toLocaleTimeString();
    li.innerText = `[${timestamp}] Value ${value} → ${layerName}`;
    historyList.prepend(li);

    // Animate CPU request
    animateCPURequest(layerFound);
}

function animateCPURequest(layer) {
    const cpuRequest = document.getElementById('cpuRequest');
    cpuRequest.style.display = 'block';

    const cpuRect = document.querySelector('.cpu').getBoundingClientRect();
    const layerRect = layer.getBoundingClientRect();

    cpuRequest.style.top = `${cpuRect.bottom - 10}px`;
    cpuRequest.style.left = `${cpuRect.left + cpuRect.width/2 - 10}px`;

    const deltaY = layerRect.top - cpuRect.bottom + 10;
    const deltaX = layerRect.left + layerRect.width/2 - (cpuRect.left + cpuRect.width/2);

    cpuRequest.animate([
        { transform: 'translate(0,0)' },
        { transform: `translate(${deltaX}px, ${deltaY}px)` }
    ], {
        duration: 800,
        easing: 'ease-in-out'
    });

    setTimeout(() => {
        cpuRequest.style.display = 'none';
    }, 900);
}
