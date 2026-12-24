// Generated Code Do Not Modify
// package org.allbinary.graphics
// import java.io.IOException
// import java.io.InputStream
// import javax.microedition.lcdui.Image
// import org.allbinary.logic.NullUtil
// import org.allbinary.platform.graphics.PlatformBitmapBase
// import org.allbinary.platform.graphics.PlatformBitmapBaseFactory

@global export class OpenGLBitmapFactory extends PlatformBitmapBaseFactory {

    jclassName(): string {
        return "org.allbinary.graphics.OpenGLBitmapFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLBitmapFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLBitmapFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLBitmapFactory.jclinitDone = true;
        OpenGLBitmapFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLBitmapFactory | null = null;
    static get instance(): OpenGLBitmapFactory | null {
        OpenGLBitmapFactory.jclinit();
        return OpenGLBitmapFactory.jv_instance;
    }
    static set instance(value: OpenGLBitmapFactory | null) {
        OpenGLBitmapFactory.jclinit();
        OpenGLBitmapFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLBitmapFactory.jv_instance = new OpenGLBitmapFactory().jinit_OpenGLBitmapFactory_0();
    }
    ARGB_8888: OpenGLBitmapConfig | null = null;

    jfields_OpenGLBitmapFactory(): void {
    this.ARGB_8888 = new OpenGLBitmapConfig().jinit_OpenGLBitmapConfig_1(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT);
    }

    jinit_OpenGLBitmapFactory_0(): OpenGLBitmapFactory {
        super.jinit_PlatformBitmapBaseFactory_0();
        this.jfields_OpenGLBitmapFactory();
        return this;
    }
    

    static getInstance(): OpenGLBitmapFactory | null {
        return OpenGLBitmapFactory.instance;
    }
    

    createBitmap_3(width: i32, height: i32, config: OpenGLBitmapConfig | null): OpenGLBitmap | null {
        if (JThrowable.pending !== null) return null;
        return new OpenGLBitmap().jinit_OpenGLBitmap_1(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT);
    }
    

    decodeStream(inputStream: JInputStream | null): OpenGLBitmap | null {
        if (JThrowable.pending !== null) return null;
        return new OpenGLBitmap().jinit_OpenGLBitmap_1(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT);
    }
    

    createBitmap(image: Image | null): PlatformBitmapBase | null {
        if (JThrowable.pending !== null) return null;
        return new OpenGLBitmap().jinit_OpenGLBitmap_1(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT);
    }
}

