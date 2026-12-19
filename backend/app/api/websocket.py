from fastapi import WebSocket

class ConnectionManager:
    def __init__(self):
        self.active_connections - []
    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connection.append(websocket)
    def disconnect(self, websocknet: WebSocket):
        if websocknet in self.active_connection:
            self.active_connections.remove(websocknet)
    async def send_personal_message(
        self,
        message: str,
        websocket: WebSocket
    ):
        await websocket.send_text(message)
    async def broadcast(self, message: str):
        for connection in self.active_connection.copy():
            try:
                await connection.send_text(message)
            except Exception:
                self.disconnect(connection)
manager = ConnectionManager()