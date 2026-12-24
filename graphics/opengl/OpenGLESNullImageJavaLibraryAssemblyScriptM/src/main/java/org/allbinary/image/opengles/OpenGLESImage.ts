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
// import javax.microedition.khronos.opengles.GL
// import javax.microedition.khronos.opengles.GL10
// import javax.microedition.lcdui.Image
// import javax.microedition.lcdui.NullImage
// import org.allbinary.platform.graphics.PlatformBitmapBase
// import org.allbinary.platform.graphics.PlatformBitmapBaseFactory
// import org.allbinary.platform.opengles.PlatformTextureBaseFactory
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

//OpenGLESNullImageJavaLibrary
@global export class OpenGLESImage extends Image implements OpenGLSurfaceChangedInterface {

    jclassName(): string {
        return "org.allbinary.image.opengles.OpenGLESImage";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLESImage.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLESImage.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLESImage.jclinitDone = true;
        OpenGLESImage.jclinit_NULL_OPENGL_IMAGE(); if (JThrowable.pending !== null) return;
        OpenGLESImage.jclinit_texture2dList(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_OPENGL_IMAGE: OpenGLESImage | null = null;
    static get NULL_OPENGL_IMAGE(): OpenGLESImage | null {
        OpenGLESImage.jclinit();
        return OpenGLESImage.jv_NULL_OPENGL_IMAGE;
    }
    static set NULL_OPENGL_IMAGE(value: OpenGLESImage | null) {
        OpenGLESImage.jclinit();
        OpenGLESImage.jv_NULL_OPENGL_IMAGE = value;
    }
    static jclinit_NULL_OPENGL_IMAGE(): void {
        OpenGLESImage.jv_NULL_OPENGL_IMAGE = new OpenGLESImage().jinit_OpenGLESImage_3(NullImage.NULL_IMAGE, PlatformBitmapBaseFactory.NULL_PLATFORM_BITMAP_BASE_FACTORY, PlatformTextureBaseFactory.NULL_PLATFORM_TEXTURE_BASE_FACTORY);
    }
    @lazy static jv_texture2dList: BasicArrayList | null = null;
    static get texture2dList(): BasicArrayList | null {
        OpenGLESImage.jclinit();
        return OpenGLESImage.jv_texture2dList;
    }
    static set texture2dList(value: BasicArrayList | null) {
        OpenGLESImage.jclinit();
        OpenGLESImage.jv_texture2dList = value;
    }
    static jclinit_texture2dList(): void {
        OpenGLESImage.jv_texture2dList = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    static readonly TYPE: i32 = 4;
    commonStrings: CommonStrings | null = null;
    textureFactory: PlatformTextureBaseFactory | null = null;
    openGLBitmap: PlatformBitmapBase | null = null;
    openGLESImageProperties: OpenGLESImageProperties | null = null;
    imageProcessor: OpenGLESImageProcessor | null = null;
    openGLESImageTranslate: OpenGLESImageTranslate | null = null;

    jfields_OpenGLESImage(): void {
    this.commonStrings = CommonStrings.getInstance();
    
    
    this.openGLESImageProperties = new OpenGLESImageProperties().jinit_OpenGLESImageProperties_0();
    this.imageProcessor = OpenGLESImageProcessor.getInstance();
    this.openGLESImageTranslate = OpenGLESImageTranslate.getInstance();
    }
    

    jinit_OpenGLESImage_3(image: Image | null, bitmapFactory: PlatformBitmapBaseFactory | null, textureFactory: PlatformTextureBaseFactory | null): OpenGLESImage {
        if (JThrowable.pending !== null) return this;
        super.jinit_Image_0();
        this.jfields_OpenGLESImage();
        { const jt = bitmapFactory!.createBitmap(image); if (JThrowable.pending !== null) return this; this.openGLBitmap = jt; }; if (JThrowable.pending !== null) return this;
        this.textureFactory = textureFactory;
        return this;
    }
    

    set(gl: GL | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JException().jinit_JException_1(this.commonStrings!.NOT_IMPLEMENTED)); return; }
    }
    

    initTexture(gl: GL10 | null): bool {
        return false;
    }
    

    drawRegion(gl: GL10 | null, viewHeight: i32, x_src: f32, y_src: f32, width: f32, height: f32, x: i32, y: i32, z: i32): void {
    }
    

    draw(gl: GL10 | null, x: i32, y: i32, z: i32): void {
    }
    

    getType(): i32 {
        return OpenGLESImage.TYPE;
    }
}

