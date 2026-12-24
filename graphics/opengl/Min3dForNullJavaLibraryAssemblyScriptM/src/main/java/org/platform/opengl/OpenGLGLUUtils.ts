// Generated Code Do Not Modify
// package org.platform.opengl
// import java.nio.ByteBuffer
// import javax.microedition.khronos.opengles.GL10
// import org.allbinary.graphics.OpenGLBitmap
// import org.allbinary.image.opengles.OpenGLESImage

@global export class OpenGLGLUUtils extends JObject {

    jclassName(): string {
        return "org.platform.opengl.OpenGLGLUUtils";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLGLUUtils.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLGLUUtils.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLGLUUtils.jclinitDone = true;
        OpenGLGLUUtils.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLGLUUtils | null = null;
    static get instance(): OpenGLGLUUtils | null {
        OpenGLGLUUtils.jclinit();
        return OpenGLGLUUtils.jv_instance;
    }
    static set instance(value: OpenGLGLUUtils | null) {
        OpenGLGLUUtils.jclinit();
        OpenGLGLUUtils.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLGLUUtils.jv_instance = new OpenGLGLUUtils().jinit_OpenGLGLUUtils_0();
    }

    jinit_OpenGLGLUUtils_0(): OpenGLGLUUtils {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): OpenGLGLUUtils | null {
        return OpenGLGLUUtils.instance;
    }
    

    makeByteBuffer(bmp: OpenGLBitmap | null, flip: bool): JByteBuffer | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    texImage2D_8_GL10StringintintbooleanOpenGLESImageintboolean(gl: GL10 | null, glVersion: string | null, target: i32, level: i32, generateMipMap: bool, openGLESImage: OpenGLESImage | null, border: i32, flip: bool): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    texImage2D_8_GL10StringintintbooleanOpenGLBitmapintboolean(gl: GL10 | null, glVersion: string | null, target: i32, level: i32, generateMipMap: bool, bitmap: OpenGLBitmap | null, border: i32, flip: bool): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
}

