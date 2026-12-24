// Generated Code Do Not Modify
// package org.platform.graphics
// import org.allbinary.image.opengles.OpenGLImageUtilBase

@global export class OpenGLImageUtil extends OpenGLImageUtilBase {

    jclassName(): string {
        return "org.platform.graphics.OpenGLImageUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLImageUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLImageUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLImageUtil.jclinitDone = true;
        OpenGLImageUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLImageUtil | null = null;
    static get instance(): OpenGLImageUtil | null {
        OpenGLImageUtil.jclinit();
        return OpenGLImageUtil.jv_instance;
    }
    static set instance(value: OpenGLImageUtil | null) {
        OpenGLImageUtil.jclinit();
        OpenGLImageUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLImageUtil.jv_instance = new OpenGLImageUtil().jinit_OpenGLImageUtil_0();
    }

    jinit_OpenGLImageUtil_0(): OpenGLImageUtil {
        super.jinit_OpenGLImageUtilBase_0();
        return this;
    }
    

    static getInstance(): OpenGLImageUtil | null {
        return OpenGLImageUtil.instance;
    }
}

