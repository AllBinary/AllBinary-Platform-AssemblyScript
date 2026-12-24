// Generated Code Do Not Modify
// package org.allbinary.device

@global export class OpenGLESNullGraphicsFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.device.OpenGLESNullGraphicsFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLESNullGraphicsFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLESNullGraphicsFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLESNullGraphicsFactory.jclinitDone = true;
        OpenGLESNullGraphicsFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLESGraphics | null = null;
    static get instance(): OpenGLESGraphics | null {
        OpenGLESNullGraphicsFactory.jclinit();
        return OpenGLESNullGraphicsFactory.jv_instance;
    }
    static set instance(value: OpenGLESGraphics | null) {
        OpenGLESNullGraphicsFactory.jclinit();
        OpenGLESNullGraphicsFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLESNullGraphicsFactory.jv_instance = new OpenGLESGraphics().jinit_OpenGLESGraphics_0();
    }

    jinit_OpenGLESNullGraphicsFactory_0(): OpenGLESNullGraphicsFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): OpenGLESGraphics | null {
        return OpenGLESNullGraphicsFactory.instance;
    }
}

