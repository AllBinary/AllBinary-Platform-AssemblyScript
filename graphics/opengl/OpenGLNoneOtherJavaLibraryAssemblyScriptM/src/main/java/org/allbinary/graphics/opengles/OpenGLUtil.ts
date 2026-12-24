// Generated Code Do Not Modify
// package org.allbinary.graphics.opengles
// import javax.microedition.lcdui.Image

@global export class OpenGLUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.OpenGLUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLUtil.jclinitDone = true;
        OpenGLUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLUtil | null = null;
    static get instance(): OpenGLUtil | null {
        OpenGLUtil.jclinit();
        return OpenGLUtil.jv_instance;
    }
    static set instance(value: OpenGLUtil | null) {
        OpenGLUtil.jclinit();
        OpenGLUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLUtil.jv_instance = new OpenGLUtil().jinit_OpenGLUtil_0();
    }

    jinit_OpenGLUtil_0(): OpenGLUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): OpenGLUtil | null {
        return OpenGLUtil.instance;
    }
    

    addImage(image: Image | null): Image | null {
        return image;
    }
    

    clear(): void {
    }
    

    addRunnable(runnable: JRunnable | null): void {
    }
}

