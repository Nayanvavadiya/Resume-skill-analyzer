try {
    require("./server.js");
} catch (e) {
    console.error("FULL ERROR STATUS:");
    console.error(e);
    if (e.stack) {
        console.error("STACK TRACE:");
        console.error(e.stack);
    }
}
