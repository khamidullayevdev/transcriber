let mediaRecorder: MediaRecorder;
let socket: WebSocket;

export const startMic = (wsUrl: string) => {
  socket = new WebSocket(wsUrl);

  socket.onopen = () => {
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0 && socket.readyState === WebSocket.OPEN) {
          socket.send(event.data);
        }
      };

      mediaRecorder.start(250); // send every 250ms
    });
  };
};

export const stopMic = () => {
  mediaRecorder?.stop();
  socket?.close();
};