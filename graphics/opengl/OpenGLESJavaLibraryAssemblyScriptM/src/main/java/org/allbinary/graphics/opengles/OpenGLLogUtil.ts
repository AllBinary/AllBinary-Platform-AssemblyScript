// Generated Code Do Not Modify
// package org.allbinary.graphics.opengles
// import javax.microedition.khronos.opengles.GL10
// import javax.microedition.lcdui.Image
// import org.allbinary.image.opengles.OpenGLStrings
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.logic.communication.log.PreLogUtil

@global export class OpenGLLogUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.OpenGLLogUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLLogUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLLogUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLLogUtil.jclinitDone = true;
        OpenGLLogUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLLogUtil | null = null;
    static get instance(): OpenGLLogUtil | null {
        OpenGLLogUtil.jclinit();
        return OpenGLLogUtil.jv_instance;
    }
    static set instance(value: OpenGLLogUtil | null) {
        OpenGLLogUtil.jclinit();
        OpenGLLogUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLLogUtil.jv_instance = new OpenGLLogUtil().jinit_OpenGLLogUtil_0();
    }
    MAX_TEXTURE: string | null = null;
    LOG_ERROR: string | null = null;
    IMAGE: string | null = null;

    jfields_OpenGLLogUtil(): void {
    this.MAX_TEXTURE = " Max Texture Size: ";
    this.LOG_ERROR = "logError";
    this.IMAGE = " Image: ";
    }

    jinit_OpenGLLogUtil_0(): OpenGLLogUtil {
        super.jinit_JObject_0();
        this.jfields_OpenGLLogUtil();
        return this;
    }
    

    static getInstance(): OpenGLLogUtil | null {
        return OpenGLLogUtil.instance;
    }
    

    logError_1(gl: GL10 | null): void {
        if (JThrowable.pending !== null) return;
        let error: i32 = gl!.glGetError(); if (JThrowable.pending !== null) return;
        if (error != GL10_JStatics.GL_NO_ERROR) {
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
            stringBuffer!.append(jnp<OpenGLStrings | null>(OpenGLStrings.getInstance()).GL_ERROR_LABEL); if (JThrowable.pending !== null) return;
            stringBuffer!.appendint(error); if (JThrowable.pending !== null) return;
            if (error == 1281) {
                stringBuffer!.append(this.MAX_TEXTURE); if (JThrowable.pending !== null) return;
                let maxTextureSize: StaticArray<i32> | null = new StaticArray<i32>(1);
                gl!.glGetIntegerv_3(GL10_JStatics.GL_MAX_TEXTURE_SIZE, maxTextureSize, 0); if (JThrowable.pending !== null) return;
                stringBuffer!.appendint(JArrays.get(maxTextureSize, 0)); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            if (error == 1280) {
                PreLogUtil.put(JObject.jtoString(stringBuffer), this, jnp<OpenGLStrings | null>(OpenGLStrings.getInstance()).SET); if (JThrowable.pending !== null) return;
            } else {
                ForcedLogUtil.log(JObject.jtoString(stringBuffer), this); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    logError_2(gl: GL10 | null, image: Image | null): void {
        if (JThrowable.pending !== null) return;
        let error: i32 = gl!.glGetError(); if (JThrowable.pending !== null) return;
        if (error != GL10_JStatics.GL_NO_ERROR) {
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
            stringBuffer!.append(jnp<OpenGLStrings | null>(OpenGLStrings.getInstance()).GL_ERROR_LABEL); if (JThrowable.pending !== null) return;
            stringBuffer!.appendint(error); if (JThrowable.pending !== null) return;
            if (error == 1281) {
                stringBuffer!.append(this.MAX_TEXTURE); if (JThrowable.pending !== null) return;
                let maxTextureSize: StaticArray<i32> | null = new StaticArray<i32>(1);
                gl!.glGetIntegerv_3(GL10_JStatics.GL_MAX_TEXTURE_SIZE, maxTextureSize, 0); if (JThrowable.pending !== null) return;
                stringBuffer!.appendint(JArrays.get(maxTextureSize, 0)); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            stringBuffer!.append(this.IMAGE); if (JThrowable.pending !== null) return;
            stringBuffer!.append(JObject.jtoString(image)); if (JThrowable.pending !== null) return;
            PreLogUtil.put(JObject.jtoString(stringBuffer), this, this.LOG_ERROR); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

