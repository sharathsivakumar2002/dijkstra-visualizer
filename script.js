const graph = {
    Hyderabad: [["Bangalore", 570], ["Chennai", 630]],
    Bangalore: [["Hyderabad", 570], ["Chennai", 350], ["Mumbai", 980]],
    Chennai: [["Hyderabad", 630], ["Bangalore", 350], ["Mumbai", 1030]],
    Mumbai: [["Bangalore", 980], ["Chennai", 1030]]
};

let start = null;
let end = null;

// Create nodes UI
const graphDiv = document.getElementById("graph");

Object.keys(graph).forEach(city => {
    const node = document.createElement("div");
    node.classList.add("node");
    node.innerText = city;

    node.onclick = () => {
        if (!start) {
            start = city;
            node.classList.add("selected");
        } else if (!end) {
            end = city;
            node.classList.add("selected");
        }
    };

    graphDiv.appendChild(node);
});

function dijkstra(start) {
    const distances = {};
    const prev = {};
    const pq = [];

    Object.keys(graph).forEach(node => {
        distances[node] = Infinity;
        prev[node] = null;
    });

    distances[start] = 0;
    pq.push([0, start]);

    while (pq.length) {
        pq.sort((a, b) => a[0] - b[0]);
        const [dist, node] = pq.shift();

        for (let [neighbor, weight] of graph[node]) {
            let newDist = dist + weight;

            if (newDist < distances[neighbor]) {
                distances[neighbor] = newDist;
                prev[neighbor] = node;
                pq.push([newDist, neighbor]);
            }
        }
    }

    return { distances, prev };
}

function getPath(prev, end) {
    let path = [];
    let curr = end;

    while (curr) {
        path.push(curr);
        curr = prev[curr];
    }

    return path.reverse();
}

function runDijkstra() {
    if (!start || !end) {
        alert("Select start and end cities");
        return;
    }

    const { distances, prev } = dijkstra(start);
    const path = getPath(prev, end);

    document.getElementById("output").innerText =
        `Distance: ${distances[end]} km | Path: ${path.join(" → ")}`;

    highlightPath(path);
}

function highlightPath(path) {
    const nodes = document.querySelectorAll(".node");

    nodes.forEach(node => {
        if (path.includes(node.innerText)) {
            node.classList.add("path");
        }
    });
}
