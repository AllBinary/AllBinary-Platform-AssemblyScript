// Generated Code Do Not Modify
// package org.platform.opengl
// import javax.microedition.khronos.opengles.GL10
// import javax.microedition.lcdui.Image
// import org.allbinary.platform.opengles.PlatformTextureBaseFactory

@global export class OpenGLTextureFactory extends PlatformTextureBaseFactory {

    jclassName(): string {
        return "org.platform.opengl.OpenGLTextureFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLTextureFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLTextureFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLTextureFactory.jclinitDone = true;
        OpenGLTextureFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLTextureFactory | null = null;
    static get instance(): OpenGLTextureFactory | null {
        OpenGLTextureFactory.jclinit();
        return OpenGLTextureFactory.jv_instance;
    }
    static set instance(value: OpenGLTextureFactory | null) {
        OpenGLTextureFactory.jclinit();
        OpenGLTextureFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLTextureFactory.jv_instance = new OpenGLTextureFactory().jinit_OpenGLTextureFactory_0();
    }
    gluUtils: OpenGLGLUUtils | null = null;

    jfields_OpenGLTextureFactory(): void {
    this.gluUtils = OpenGLGLUUtils.getInstance();
    }
    

    static getInstance(): OpenGLTextureFactory | null {
        return OpenGLTextureFactory.instance;
    }
    

    jinit_OpenGLTextureFactory_0(): OpenGLTextureFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_PlatformTextureBaseFactory_0();
        this.jfields_OpenGLTextureFactory();
        return this;
    }
    

    load(gl: GL10 | null, target: i32, level: i32, image: Image | null, border: i32, flip: bool): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
}

