/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.image.opengles
// import javax.microedition.lcdui.Image
// import org.allbinary.platform.graphics.PlatformBitmapBaseFactory
// import org.allbinary.platform.opengles.PlatformTextureBaseFactory

@global export class OpenGLImageFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.image.opengles.OpenGLImageFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLImageFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLImageFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLImageFactory.jclinitDone = true;
        OpenGLImageFactory.jclinit_NULL_OPENGL_IMAGE_FACTORY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_OPENGL_IMAGE_FACTORY: OpenGLImageFactory | null = null;
    static get NULL_OPENGL_IMAGE_FACTORY(): OpenGLImageFactory | null {
        OpenGLImageFactory.jclinit();
        return OpenGLImageFactory.jv_NULL_OPENGL_IMAGE_FACTORY;
    }
    static set NULL_OPENGL_IMAGE_FACTORY(value: OpenGLImageFactory | null) {
        OpenGLImageFactory.jclinit();
        OpenGLImageFactory.jv_NULL_OPENGL_IMAGE_FACTORY = value;
    }
    static jclinit_NULL_OPENGL_IMAGE_FACTORY(): void {
        OpenGLImageFactory.jv_NULL_OPENGL_IMAGE_FACTORY = new OpenGLImageFactory().jinit_OpenGLImageFactory_0();
    }

    jinit_OpenGLImageFactory_0(): OpenGLImageFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    getInstance3(image: Image | null, bitmapFactory: PlatformBitmapBaseFactory | null, textureFactory: PlatformTextureBaseFactory | null): Image | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
}

