
let StreamController
const stream = new ReadableStream({
    start(controller) {
        // Manually enqueue data into the stream
        StreamController = controller
    }
});
// Create a reader for the stream
const reader = stream.getReader();


const loadStream = () => {
    console.log('loading stream >>>>')
    const stream = new ReadableStream({
        start(controller) {
            // Manually enqueue data into the stream
            StreamController = controller
        }
    });
    // Create a reader for the stream
    const reader = stream.getReader();
    
    return {
        reader: reader,
        stream: stream,
        StreamController: StreamController,
    }

}

export {
    StreamController,
    reader,
    stream,
    loadStream,
}



