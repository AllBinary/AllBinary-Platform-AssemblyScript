// Generated Code Do Not Modify
// package org.allbinary.graphics.opengles

@global export class NullOpenGLProcessorFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.NullOpenGLProcessorFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullOpenGLProcessorFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); NullOpenGLProcessorFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullOpenGLProcessorFactory.jclinitDone = true;
        NullOpenGLProcessorFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLProcessor | null = null;
    static get instance(): OpenGLProcessor | null {
        NullOpenGLProcessorFactory.jclinit();
        return NullOpenGLProcessorFactory.jv_instance;
    }
    static set instance(value: OpenGLProcessor | null) {
        NullOpenGLProcessorFactory.jclinit();
        NullOpenGLProcessorFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        NullOpenGLProcessorFactory.jv_instance = new OpenGLProcessor().jinit_OpenGLProcessor_0();
    }

    jinit_NullOpenGLProcessorFactory_0(): NullOpenGLProcessorFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): OpenGLProcessor | null {
        return NullOpenGLProcessorFactory.instance;
    }
}

