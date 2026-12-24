// Generated Code Do Not Modify
// package org.allbinary.graphics.opengles

@global export class OpenGLThreadUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.OpenGLThreadUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLThreadUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLThreadUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLThreadUtil.jclinitDone = true;
        OpenGLThreadUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLThreadUtil | null = null;
    static get instance(): OpenGLThreadUtil | null {
        OpenGLThreadUtil.jclinit();
        return OpenGLThreadUtil.jv_instance;
    }
    static set instance(value: OpenGLThreadUtil | null) {
        OpenGLThreadUtil.jclinit();
        OpenGLThreadUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLThreadUtil.jv_instance = new OpenGLThreadUtil().jinit_OpenGLThreadUtil_0();
    }

    jinit_OpenGLThreadUtil_0(): OpenGLThreadUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): OpenGLThreadUtil | null {
        return OpenGLThreadUtil.instance;
    }
    

    set(glSurfaceView: Object | null): void {
    }
    

    onPause(): void {
    }
    

    onResume(): void {
    }
}

