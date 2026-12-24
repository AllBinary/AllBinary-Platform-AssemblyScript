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
// package org.allbinary.media.image
// import javax.microedition.lcdui.Image
// import org.allbinary.graphics.Anchor

@global export class ImageRotationUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.media.image.ImageRotationUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ImageRotationUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ImageRotationUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ImageRotationUtil.jclinitDone = true;
        ImageRotationUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ImageRotationUtil | null = null;
    static get instance(): ImageRotationUtil | null {
        ImageRotationUtil.jclinit();
        return ImageRotationUtil.jv_instance;
    }
    static set instance(value: ImageRotationUtil | null) {
        ImageRotationUtil.jclinit();
        ImageRotationUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ImageRotationUtil.jv_instance = new ImageRotationUtil().jinit_ImageRotationUtil_0();
    }
    anchor: i32 = 0;

    jfields_ImageRotationUtil(): void {
    this.anchor = Anchor.TOP_LEFT;
    }
    

    static getInstance(): ImageRotationUtil | null {
        return ImageRotationUtil.instance;
    }
    

    jinit_ImageRotationUtil_0(): ImageRotationUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_ImageRotationUtil();
        return this;
    }
    

    createRotatedImage(originalImage: Image | null, rotationInDegrees: i32): Image | null {
        return originalImage;
    }
}

