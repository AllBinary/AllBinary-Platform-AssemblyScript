// Generated Code Do Not Modify
// package org.allbinary.device

@global export class OpenGLESGraphicsFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.device.OpenGLESGraphicsFactory";
    }

    jinit_OpenGLESGraphicsFactory_0(): OpenGLESGraphicsFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    getOpenGLESGraphicsInstance(): OpenGLESGraphics | null {
        if (JThrowable.pending !== null) return null;
        return OpenGLESNullGraphicsFactory.getInstance();
    }
}

